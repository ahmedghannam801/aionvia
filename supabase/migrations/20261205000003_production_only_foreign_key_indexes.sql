-- The foreign key indexes of the tables the migrations do not reproduce
-- ===========================================================================
--
-- WHY THIS EXISTS
-- ---------------
-- The previous migration gave an index to every foreign key that the files in
-- this folder describe. The production schema is larger than that: it holds
-- three tables that were created outside this repository, and each of them
-- carries a foreign key with no index behind it.
--
--   * user_experience_certificates.experience_id
--   * user_experience_progress.experience_id
--   * volunteer_opportunity_saves.opportunity_id
--
-- A foreign key with no index is a join path that Postgres cannot use, so
-- every query that follows one of those relationships reads the whole
-- referencing table. These tables grow with every candidate and every
-- volunteer opportunity, so the cost grows with them.
--
-- WHY THE STATEMENTS ARE GUARDED
-- ------------------------------
-- These three tables are not in the migration folder, so a database built
-- from this folder alone does not have them. A plain `CREATE INDEX` on a
-- table that is not there fails, and the whole migration would be rejected.
--
-- So each index is created only when its table is there. On production the
-- tables are there and the index is created; on a fresh database the
-- statement is skipped and the migration still applies cleanly.
--
-- Nothing else is touched: no table is altered, no row is rewritten, and no
-- existing query changes meaning.

-- The candidate's own certificates of experience.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
     WHERE table_schema = 'public' AND table_name = 'user_experience_certificates'
  ) THEN
    CREATE INDEX IF NOT EXISTS idx_user_experience_certificates_experience_id
      ON public.user_experience_certificates (experience_id);
  END IF;
END $$;

-- The candidate's progress through their own experience.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
     WHERE table_schema = 'public' AND table_name = 'user_experience_progress'
  ) THEN
    CREATE INDEX IF NOT EXISTS idx_user_experience_progress_experience_id
      ON public.user_experience_progress (experience_id);
  END IF;
END $$;

-- The volunteer opportunities the candidate has saved.
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
     WHERE table_schema = 'public' AND table_name = 'volunteer_opportunity_saves'
  ) THEN
    CREATE INDEX IF NOT EXISTS idx_volunteer_opportunity_saves_opportunity_id
      ON public.volunteer_opportunity_saves (opportunity_id);
  END IF;
END $$;
