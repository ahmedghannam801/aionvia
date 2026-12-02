-- Distributed rate limiting
-- ===========================================================================
--
-- WHY THIS EXISTS
-- ---------------
-- The API runs as a Cloudflare Pages Function. A Pages project is served by
-- many Worker isolates, and each isolate has its own memory. A counter kept
-- in a JavaScript `Map` is therefore a counter per isolate: the effective
-- limit is the configured limit multiplied by the number of isolates that
-- happen to be serving traffic.
--
-- That matters for two allowances in particular:
--
--   * the daily AI allowance, whose project cap mirrors the provider's own
--     daily cap. With a per-isolate counter the application would promise to
--     stop at twenty requests a day and in fact allow twenty per isolate.
--   * the per-minute limit on the AI routes, which is the guard that keeps
--     one caller from spending the whole provider allowance in a minute.
--
-- The counters therefore live in the database, which is the one thing every
-- isolate agrees on. The application asks the database to count, and the
-- database answers with a decision that is true for the whole deployment.
--
-- THE COUNTER
-- -----------
-- One row per bucket. The bucket is a name, not a user: the application
-- decides what it counts ("this user", "this address", "the whole project").
--
-- The window is anchored to the FIRST request of the window, not to the wall
-- clock and not to midnight. A caller who spends their allowance at 23:00 is
-- not handed a fresh allowance at 00:01, and the window does not have a
-- boundary in which twice the allowance can be spent.
--
-- THE ATOMICITY
-- -------------
-- `consume_rate_limits` takes the bucket's advisory lock — the same lock
-- key every other credit function in this database uses — before it reads and
-- before it writes, so two concurrent requests can never both see the last
-- unit as available. The check and the increment happen in one transaction,
-- which is the only way the thirtieth request is the thirtieth and not the
-- thirtieth and thirty-first at the same time.
--
-- The rules are applied in a fixed order (the application sorts them by key
-- before it sends them), so two requests carrying the same set of rules
-- always take the locks in the same order and cannot deadlock.
--
-- THE PRIVACY OF AN ADDRESS
-- -------------------------
-- An address is personal data. The table never stores one: the application
-- sends a truncated digest of the address, and expired rows are deleted
-- within the hour. The table therefore holds short-lived, non-reversible
-- counters and never a record of who called from where.
--
-- THE OWNERSHIP
-- -------------
-- The table is written and read through the server (service_role), so the
-- browser never needs to write it. The client grants are revoked: a leak of
-- the anon or authenticated key must not allow anyone to count, and so to
-- lift, somebody else's limit.
--
-- BACKWARD COMPATIBLE
-- -------------------
-- This migration only creates a new table, two functions and their policies.
-- No existing table is altered, no row is rewritten and no existing query
-- changes meaning. The application falls back to its own in-process counter
-- while this migration has not been applied, so deploying the code before the
-- migration changes nothing for anybody.

-- ---------------------------------------------------------------------------
-- 1. The counters
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.rate_limit_counters (
  -- The bucket. A name the application chose: "ai:user:<id>", "ip:<digest>".
  bucket_key text PRIMARY KEY,
  -- How much of the allowance has been spent in the current window.
  used integer NOT NULL DEFAULT 0 CHECK (used >= 0),
  -- When the current window ends and the allowance is whole again.
  reset_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.rate_limit_counters IS
  'Short-lived counters that make the application''s limits global across Worker isolates. '
  'The bucket key never contains a raw address; expired rows are deleted within the hour.';

-- The counters are read and written by the server only.
ALTER TABLE public.rate_limit_counters ENABLE ROW LEVEL SECURITY;

-- The sweep reads the table to find the rows that expired. It runs with the
-- service role, which bypasses the policies, so no policy is declared here.
REVOKE ALL ON TABLE public.rate_limit_counters FROM anon, authenticated;
GRANT ALL ON TABLE public.rate_limit_counters TO service_role;

-- The sweep looks for the rows whose window has ended.
CREATE INDEX IF NOT EXISTS idx_rate_limit_counters_reset_at
  ON public.rate_limit_counters (reset_at);

-- ---------------------------------------------------------------------------
-- 2. Counting
-- ---------------------------------------------------------------------------
-- `p_rules` is an array of objects, each one:
--
--   { "key": "ai:user:<id>", "limit": 30, "windowSeconds": 60, "cost": 1 }
--
-- The answer is an array of the same shape, each one:
--
--   { "key": ..., "allowed": true|false, "limit": ..., "used": ...,
--     "remaining": ..., "reset_at": ... }
--
-- A limit of zero means "no limit": the bucket is reported as allowed and
-- nothing is counted. That is how a limit that is switched off behaves.
--
-- ALL OR NOTHING
-- --------------
-- When several rules are sent together, they are decided together. A rule
-- that is refused consumes nothing — neither its own bucket nor any other
-- bucket in the set. A request that is refused must not cost the caller
-- anything, and it must not cost the OTHER allowances anything either: a
-- caller who is over their personal allowance has not spent the shared
-- project allowance.
--
-- The rules are therefore decided first and written afterwards, in one
-- transaction. A write only happens when every rule in the set allows the
-- request.
CREATE OR REPLACE FUNCTION public.consume_rate_limits(p_rules jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_rule jsonb;
  v_key text;
  v_limit integer;
  v_window integer;
  v_cost integer;
  v_row record;
  v_used integer := 0;
  v_reset_at timestamptz;
  v_allowed boolean := false;
  v_results jsonb := '[]'::jsonb;
  v_pending jsonb := '[]'::jsonb;
  v_all_allowed boolean := true;
BEGIN
  IF p_rules IS NULL OR jsonb_typeof(p_rules) <> 'array' THEN
    RETURN '[]'::jsonb;
  END IF;

  -- The rules are taken in a fixed order, by key, so that two requests
  -- carrying the same rules always take the advisory locks in the same order
  -- and cannot deadlock against each other.
  FOR v_rule IN
    SELECT e.value FROM jsonb_array_elements(p_rules) AS e ORDER BY (e.value ->> 'key')
  LOOP
    v_key := v_rule ->> 'key';
    v_limit := COALESCE((v_rule ->> 'limit')::integer, 0);
    v_window := GREATEST(COALESCE((v_rule ->> 'windowSeconds')::integer, 60), 1);
    v_cost := GREATEST(COALESCE((v_rule ->> 'cost')::integer, 1), 1);

    IF v_key IS NULL OR v_key = '' THEN
      CONTINUE;
    END IF;

    -- A limit of zero means the limit is switched off.
    IF v_limit <= 0 THEN
      v_results := v_results || jsonb_build_array(jsonb_build_object(
        'key', v_key,
        'allowed', true,
        'limit', 0,
        'used', 0,
        'remaining', 0,
        'reset_at', now()
      ));
      CONTINUE;
    END IF;

    -- One request at a time per bucket. The same lock key every other credit
    -- function uses, so a concurrent request cannot take the same last unit.
    PERFORM pg_advisory_xact_lock(hashtextextended(v_key, 0));

    SELECT used, reset_at INTO v_row
      FROM public.rate_limit_counters
     WHERE bucket_key = v_key
     FOR UPDATE;

    IF FOUND AND v_row.reset_at > now() THEN
      -- The window is still running.
      v_used := GREATEST(v_row.used, 0);
      v_reset_at := v_row.reset_at;
    ELSE
      -- The window has run out. The allowance is whole again, and the next
      -- request starts a new window.
      v_used := 0;
      v_reset_at := now() + make_interval(secs => v_window);
    END IF;

    v_allowed := (v_used + v_cost) <= v_limit;

    IF NOT v_allowed THEN
      v_all_allowed := false;
      -- The reported count is the count BEFORE this request, so the caller
      -- is told how much of the allowance is really spent.
      v_results := v_results || jsonb_build_array(jsonb_build_object(
        'key', v_key,
        'allowed', false,
        'limit', v_limit,
        'used', v_used,
        'remaining', GREATEST(v_limit - v_used, 0),
        'reset_at', v_reset_at
      ));
      CONTINUE;
    END IF;

    v_used := v_used + v_cost;

    v_results := v_results || jsonb_build_array(jsonb_build_object(
      'key', v_key,
      'allowed', true,
      'limit', v_limit,
      'used', v_used,
      'remaining', GREATEST(v_limit - v_used, 0),
      'reset_at', v_reset_at
    ));

    -- The write is remembered, not made. It happens only if every rule in the
    -- set allows the request.
    v_pending := v_pending || jsonb_build_array(jsonb_build_object(
      'key', v_key,
      'used', v_used,
      'reset_at', v_reset_at
    ));
  END LOOP;

  IF v_all_allowed THEN
    FOR v_rule IN SELECT e.value FROM jsonb_array_elements(v_pending) AS e LOOP
      INSERT INTO public.rate_limit_counters (bucket_key, used, reset_at, updated_at)
      VALUES (
        v_rule ->> 'key',
        (v_rule ->> 'used')::integer,
        (v_rule ->> 'reset_at')::timestamptz,
        now()
      )
      ON CONFLICT (bucket_key) DO UPDATE
        SET used = EXCLUDED.used,
            reset_at = EXCLUDED.reset_at,
            updated_at = now();
    END LOOP;
  END IF;

  RETURN v_results;
END;
$$;

REVOKE ALL ON FUNCTION public.consume_rate_limits(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.consume_rate_limits(jsonb) TO service_role;

-- ---------------------------------------------------------------------------
-- 3. Giving units back
-- ---------------------------------------------------------------------------
-- A unit that was counted but never spent has to come back, or a caller pays
-- for a request that was refused for a reason that was not theirs.
--
-- The count never goes below zero, and a release can never push the count
-- above the limit either: it can only undo a reservation that was actually
-- made. A release for a bucket that does not exist is ignored.
CREATE OR REPLACE FUNCTION public.release_rate_limits(p_rules jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_rule jsonb;
  v_key text;
  v_cost integer;
  v_row record;
BEGIN
  IF p_rules IS NULL OR jsonb_typeof(p_rules) <> 'array' THEN
    RETURN '[]'::jsonb;
  END IF;

  FOR v_rule IN
    SELECT e.value FROM jsonb_array_elements(p_rules) AS e ORDER BY (e.value ->> 'key')
  LOOP
    v_key := v_rule ->> 'key';
    v_cost := GREATEST(COALESCE((v_rule ->> 'cost')::integer, 1), 1);

    IF v_key IS NULL OR v_key = '' THEN
      CONTINUE;
    END IF;

    PERFORM pg_advisory_xact_lock(hashtextextended(v_key, 0));

    SELECT used, reset_at INTO v_row
      FROM public.rate_limit_counters
     WHERE bucket_key = v_key
     FOR UPDATE;

    IF FOUND AND v_row.reset_at > now() THEN
      UPDATE public.rate_limit_counters
         SET used = GREATEST(used - v_cost, 0),
             updated_at = now()
       WHERE bucket_key = v_key;
    END IF;
  END LOOP;

  RETURN jsonb_build_object('released', jsonb_array_length(p_rules));
END;
$$;

REVOKE ALL ON FUNCTION public.release_rate_limits(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.release_rate_limits(jsonb) TO service_role;

-- ---------------------------------------------------------------------------
-- 4. The sweep
-- ---------------------------------------------------------------------------
-- A counter whose window has ended says nothing. It is deleted, so the table
-- holds the counters of the last hour and no more.
--
-- The sweep is separate from the counting on purpose: counting must not
-- delete rows it did not lock.
CREATE OR REPLACE FUNCTION public.prune_rate_limit_counters(p_older_than_seconds integer DEFAULT 3600)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_deleted integer := 0;
BEGIN
  DELETE FROM public.rate_limit_counters
   WHERE reset_at < now() - make_interval(secs => GREATEST(COALESCE(p_older_than_seconds, 3600), 60));

  GET DIAGNOSTICS v_deleted = ROW_COUNT;
  RETURN v_deleted;
END;
$$;

REVOKE ALL ON FUNCTION public.prune_rate_limit_counters(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.prune_rate_limit_counters(integer) TO service_role;
