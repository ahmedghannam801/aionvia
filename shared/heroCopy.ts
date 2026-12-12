/**
 * The hero's sample plan, in Arabic.
 *
 * The panel on the landing page runs the platform's own planning engine
 * against the real role catalogue, so what it shows is catalogue data: the
 * role, its domain, the first phase, the first task and the three skills it
 * is worth closing first. The labels around them were translated long ago;
 * the data was not, so an Arabic page showed an English plan in the middle of
 * an Arabic sentence.
 *
 * Translating the catalogue is a product decision — it would change every
 * screen, not this one — so the hero carries its own Arabic sample instead.
 * It is keyed by the English the engine actually produces, and anything the
 * map does not know falls back to the English rather than to an empty box, so
 * a catalogue change can never blank the hero.
 *
 * The numbers are not in here: they come from the engine and stay the
 * engine's, in both languages.
 */

const HERO_AR: Record<string, string> = {
  'Data Analyst': 'محلل بيانات',
  'Data & Analytics': 'البيانات والتحليلات',
  'Data Analyst Foundations': 'أساسيات تحليل البيانات',
  'Complete a SQL-for-analytics course and analyse a public dataset':
    'خلّص كورس SQL للتحليلات وحلّل مجموعة بيانات عامة',
  'Learn Business Communication': 'ذاكر مهارات التواصل المهني',
  'Business Communication': 'التواصل المهني',
  'Data Visualization (Tableau/Power BI)': 'تصوير البيانات (Tableau / Power BI)',
  'Excel / Spreadsheets Modeling': 'نمذجة البيانات على Excel',
  'Python for Data Analysis': 'بايثون لتحليل البيانات',
  Statistics: 'الإحصاء',
  SQL: 'SQL',
};

/**
 * One line of the hero's plan, in the interface's language.
 *
 * `language` is passed rather than read so the component decides once, and a
 * string with no Arabic entry is returned as it is: a half-translated plan is
 * better than a blank panel.
 */
export function heroLine(text: string | undefined | null, language: 'en' | 'ar'): string {
  if (!text) return '';
  if (language !== 'ar') return text;
  return HERO_AR[text] ?? text;
}
