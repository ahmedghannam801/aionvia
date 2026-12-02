-- The missing foreign key indexes
-- ===========================================================================
--
-- WHY THIS EXISTS
-- ---------------
-- A foreign key is a promise that a row points at a row that exists. On the
-- referencing side it is also a join path, and Postgres will NOT use an
-- index for it unless one exists. The consequence is that every query which
-- follows the relationship — a join, a cascade, a "delete everything that
-- belongs to this record" — has to read the whole referencing table to find
-- the handful of rows that match.
--
-- The tables that grow with every user are the ones this hurts most. The
-- conversation history (`ai_messages`) is written on every message and read
-- back on every conversation; the payment and subscription tables are small
-- today and grow with every purchase.
--
-- WHY THESE ARE ADDED AND NONE ARE REMOVED
-- -----------------------------------------
-- An index that is never used is a cost: it is written on every insert and
-- it makes the table bigger. An index that is missing is a cost that grows
-- with the data. The audit found both, but the two are not symmetrical.
--
-- Adding an index cannot change a result — it can only change how fast a
-- result is produced. Removing one CAN change a result: a query that relied
-- on an index to find its rows can fall back to a scan, and a query that
-- relied on a UNIQUE constraint to reject a duplicate will not reject it at
-- all.
--
-- So this migration only adds. The indexes that look unused are listed at the
-- end of this file as something to CONFIRM with `pg_stat_user_indexes` and
-- `EXPLAIN` on the real data before anything is removed. An operator with
-- the numbers can then decide, with evidence, rather than on a hunch.
--
-- THE NAMING
-- ----------
-- `idx_<table>_<columns>`. The repository already uses this for 170 of its
-- 199 indexes, so the new ones follow it and the old exceptions
-- (`<table>_<columns>_idx`, `<table>_<columns>_key`) stay where they are.
--
-- BACKWARD COMPATIBLE
-- -------------------
-- This migration only creates indexes. No table is altered, no row is
-- rewritten and no existing query changes meaning.

-- ---------------------------------------------------------------------------
-- 1. The tables that are written on every request
-- ---------------------------------------------------------------------------
-- The conversation history is written on every message the candidate sends.
-- Its `profile_id` is the column every read is scoped by.
CREATE INDEX IF NOT EXISTS idx_ai_messages_profile_id
  ON public.ai_messages (profile_id);

-- The disputes table is read by the administration and by the candidate.
CREATE INDEX IF NOT EXISTS idx_stripe_disputes_profile_id
  ON public.stripe_disputes (profile_id);

-- ---------------------------------------------------------------------------
-- 2. The join paths of the subscription and payment tables
-- ---------------------------------------------------------------------------
-- A subscription is joined to its plan on every read of the candidate's
-- entitlements, and to its last payment whenever the state of the
-- subscription is shown.
CREATE INDEX IF NOT EXISTS idx_subscriptions_plan_id
  ON public.subscriptions (plan_id);

CREATE INDEX IF NOT EXISTS idx_subscriptions_latest_payment_id
  ON public.subscriptions (latest_payment_id);

CREATE INDEX IF NOT EXISTS idx_payment_requests_plan_id
  ON public.payment_requests (plan_id);

-- The coupon a payment was made with, read whenever a payment is reviewed.
CREATE INDEX IF NOT EXISTS idx_payment_requests_coupon_id
  ON public.payment_requests (coupon_id);

-- The events of the email delivery service are joined to the queue row they
-- belong to on every delivery check, and the table grows with every message
-- the platform sends.
CREATE INDEX IF NOT EXISTS idx_email_events_email_queue_id
  ON public.email_events (email_queue_id);

-- ---------------------------------------------------------------------------
-- 3. The join paths of the product tables
-- ---------------------------------------------------------------------------
-- Which skills a course teaches, looked up by skill when the candidate's
-- skills are matched against the catalogue.
CREATE INDEX IF NOT EXISTS idx_course_skills_skill_id
  ON public.course_skills (skill_id);

-- Which roadmap task carries a skill.
CREATE INDEX IF NOT EXISTS idx_roadmap_tasks_skill_id
  ON public.roadmap_tasks (skill_id);

-- Which roadmap task carries the evidence it was built from.
CREATE INDEX IF NOT EXISTS idx_roadmap_tasks_evidence_id
  ON public.roadmap_tasks (evidence_id);

-- The measurement of a CV version.
CREATE INDEX IF NOT EXISTS idx_cv_measurements_cv_version_id
  ON public.cv_measurements (cv_version_id);

-- The events of the subscription system, joined to the payment that caused
-- them.
CREATE INDEX IF NOT EXISTS idx_subscription_events_payment_request_id
  ON public.subscription_events (payment_request_id);

-- The reward ledger a referral was paid from.
CREATE INDEX IF NOT EXISTS idx_referral_relations_reward_ledger_id
  ON public.referral_relations (reward_ledger_id);

-- The birthday rewards and the consent and the payment they belong to.
CREATE INDEX IF NOT EXISTS idx_birthday_rewards_privacy_consent_id
  ON public.birthday_rewards (privacy_consent_id);

CREATE INDEX IF NOT EXISTS idx_birthday_rewards_redeemed_payment_id
  ON public.birthday_rewards (redeemed_payment_id);

-- ---------------------------------------------------------------------------
-- 4. The administration and audit paths
-- ---------------------------------------------------------------------------
-- These are read rarely and written rarely, but they are read by every
-- audit, and an audit that scans a table to find six rows is an audit that
-- gets slow.
CREATE INDEX IF NOT EXISTS idx_admin_users_created_by
  ON public.admin_users (created_by);

CREATE INDEX IF NOT EXISTS idx_announcements_created_by
  ON public.announcements (created_by);

CREATE INDEX IF NOT EXISTS idx_coupon_definitions_created_by
  ON public.coupon_definitions (created_by);

CREATE INDEX IF NOT EXISTS idx_payment_requests_reviewed_by
  ON public.payment_requests (reviewed_by);

-- The application package and the records it was made from.
CREATE INDEX IF NOT EXISTS idx_application_packages_source_cv_id
  ON public.application_packages (source_cv_id);

CREATE INDEX IF NOT EXISTS idx_application_packages_tailored_cv_id
  ON public.application_packages (tailored_cv_id);

CREATE INDEX IF NOT EXISTS idx_application_packages_tailored_cv_version_id
  ON public.application_packages (tailored_cv_version_id);

CREATE INDEX IF NOT EXISTS idx_application_packages_cover_letter_id
  ON public.application_packages (cover_letter_id);

-- ---------------------------------------------------------------------------
-- 5. The filter that has no index at all
-- ---------------------------------------------------------------------------
-- The administration screen filters the profiles by their type. There is no
-- index on that column, so the screen reads every profile in the platform.
CREATE INDEX IF NOT EXISTS idx_profiles_user_type
  ON public.profiles (user_type);

-- ---------------------------------------------------------------------------
-- 6. What this migration deliberately does NOT do
-- ---------------------------------------------------------------------------
-- The audit found indexes that no query in the code appears to use:
--
--   idx_profiles_location
--   idx_educations_institution, idx_educations_field, idx_educations_degree
--   idx_courses_title_lower
--   idx_skills_name_lower
--   idx_email_preferences_digest
--   idx_career_milestones_date
--   idx_interview_sessions_created_at
--   idx_volunteer_opportunities_kind
--   idx_projects_profile_id
--   idx_profile_certifications_profile_id
--   idx_profile_languages_profile_id
--   idx_user_skills_user_id
--   idx_cv_versions_cv_id
--   idx_course_skills_course_id
--   idx_course_roles_course_id
--   idx_roadmap_phases_roadmap_id
--   idx_roadmap_milestones_phase_id
--   idx_roadmap_tasks_milestone_id
--   idx_volunteer_opportunities_active
--   idx_volunteer_opportunities_status
--   idx_volunteer_opportunities_source
--
-- None of them is removed here, and none of them should be removed on the
-- strength of reading the code. A query that is only run by an administrator
-- once a month, a report that is only run at night, and a query that is
-- written by a tool rather than by hand all leave no trace in the source.
--
-- The evidence that settles it is in the database itself:
--
--   SELECT s.relname, s.seq_scan, s.idx_scan
--     FROM pg_stat_user_indexes s
--     JOIN pg_index i ON i.indexrelid = s.indexrelid
--    WHERE NOT i.indisunique
--    ORDER BY s.idx_scan ASC;
--
-- An index with a scan count of zero since the last statistics reset, whose
-- columns are not a prefix of a UNIQUE constraint that covers the same
-- ground, is a candidate. It is a decision to make with the numbers, not
-- with a hunch.
