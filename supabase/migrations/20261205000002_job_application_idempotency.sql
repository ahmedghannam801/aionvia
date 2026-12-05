-- The idempotency of a job application
-- ===========================================================================
--
-- WHY THIS EXISTS
-- ---------------
-- A job application is a write the candidate can send twice: the button is
-- pressed twice, the network retries, the tab is closed and reopened on a
-- phone that was slow. The first one is a fact about their search; the second
-- one is the same fact again, and it produces a second row.
--
-- The table had no way to tell the two apart. Every other write that costs
-- money or reaches a third party already has an idempotency key:
--
--   * the background jobs carry one, with a UNIQUE index behind it;
--   * the email queue carries one;
--   * the payment records carry one;
--   * the credit ledger carries one, derived from the request itself.
--
-- The job applications were the ones that did not, and they were the ones
-- with nothing to stop the second row either.
--
-- WHY THE KEY COMES FROM THE CALLER
-- --------------------------------
-- A key derived from what the request says would refuse a second, genuine
-- application to the same company — two different things the candidate did
-- that look the same from the outside. That would break a feature.
--
-- So the key identifies the OPERATION: the client generates one when the
-- candidate starts the action and sends it with every attempt. A retry
-- carries the same key and is answered with the application that was already
-- created; a second application carries a different one and is a second
-- operation.
--
-- A request without a key is not idempotent, and that is deliberate.
--
-- THE COLUMN
-- ----------
-- It is nullable, and the index is partial. Every row that exists today has
-- no key, and the index does not cover it: nothing that exists changes
-- meaning, no row is rewritten, and the rows that are written from now on
-- are the ones that can be recognised as repeats.
--
-- The key is stored as it arrives. It is an identifier the caller invented,
-- not something the database has to understand, and it is never used to
-- decide anything about the candidate.

ALTER TABLE public.job_applications
  ADD COLUMN IF NOT EXISTS idempotency_key text;

COMMENT ON COLUMN public.job_applications.idempotency_key IS
  'The caller''s key for the operation. The same key means the same application, so a retry is answered with the row that already exists.';

-- The index is partial on purpose: the rows that were written before this
-- column existed have no key, and they are not affected by it.
CREATE UNIQUE INDEX IF NOT EXISTS idx_job_applications_idempotency_key
  ON public.job_applications (profile_id, idempotency_key)
  WHERE idempotency_key IS NOT NULL;
