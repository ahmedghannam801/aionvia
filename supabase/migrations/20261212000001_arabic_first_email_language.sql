-- New accounts start in Arabic.
--
-- The product is Arabic-first for its audience, but `user_preferences.language`
-- defaulted to English, and the signup trigger inserts a row without naming a
-- language. A new sign-up therefore received English mail while the interface
-- they signed up from was Arabic.
--
-- This changes the default only. Anyone who has chosen a language keeps it, and
-- the signup path still writes the visitor's own choice when they made one.
ALTER TABLE public.user_preferences
  ALTER COLUMN language SET DEFAULT 'ar';

COMMENT ON COLUMN public.user_preferences.language IS
  'The reader''s language for the interface and for email. Arabic unless they chose otherwise.';
