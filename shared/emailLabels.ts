/**
 * The Arabic names of the places and application stages the product records.
 *
 * A place name is not a brand: an Arabic reader expects القاهرة where the
 * record says Cairo. A place the map does not know keeps its own name rather
 * than being guessed at.
 */
export const PLACE_LABELS_AR: Record<string, string> = {
  Egypt: 'مصر',
  Worldwide: 'حول العالم',
  Global: 'عالميًا',
  'Cairo, Egypt': 'القاهرة، مصر',
  'Giza, Egypt': 'الجيزة، مصر',
  'Sheikh Zayed City, Egypt': 'مدينة الشيخ زايد، مصر',
  'United States': 'الولايات المتحدة',
  Online: 'عبر الإنترنت',
  Remote: 'عن بُعد',
  'Egypt / Global': 'مصر / عالميًا',
  'University campuses': 'حرم الجامعات',
  'University campuses / Online': 'حرم الجامعات / عبر الإنترنت',
  // Countries, which the record pages print on their own line.
  'United Kingdom': 'المملكة المتحدة',
  'United Arab Emirates': 'الإمارات',
  'Saudi Arabia': 'السعودية',
  Jordan: 'الأردن',
  Lebanon: 'لبنان',
  Morocco: 'المغرب',
  Tunisia: 'تونس',
  Turkey: 'تركيا',
  Germany: 'ألمانيا',
  France: 'فرنسا',
  Kenya: 'كينيا',
  'South Africa': 'جنوب أفريقيا',
  India: 'الهند',
  Canada: 'كندا',
  Australia: 'أستراليا',
  Netherlands: 'هولندا',
  Spain: 'إسبانيا',
  Italy: 'إيطاليا',
  Sweden: 'السويد',
  Norway: 'النرويج',
  Denmark: 'الدنمارك',
  Switzerland: 'سويسرا',
  Belgium: 'بلجيكا',
  Austria: 'النمسا',
  Ireland: 'أيرلندا',
  Poland: 'بولندا',
  Portugal: 'البرتغال',
  Greece: 'اليونان',
  Nigeria: 'نيجيريا',
  Ghana: 'غانا',
  Uganda: 'أوغندا',
  Rwanda: 'رواندا',
  Ethiopia: 'إثيوبيا',
  Pakistan: 'باكستان',
  Bangladesh: 'بنغلاديش',
  Indonesia: 'إندونيسيا',
  Malaysia: 'ماليزيا',
  Singapore: 'سنغافورة',
  Japan: 'اليابان',
  China: 'الصين',
  Brazil: 'البرازيل',
  Mexico: 'المكسيك',
  Argentina: 'الأرجنتين',
  Chile: 'تشيلي',
  Colombia: 'كولومبيا',
  Peru: 'بيرو',
  'United States of America': 'الولايات المتحدة',
};


/** A place in Arabic, or the name the record gives it. */
export function placeLabelAr(place: string): string {
  return PLACE_LABELS_AR[place] ?? place;
}

/** Whether the map knows this place, for a caller that would rather leave the line out. */
export function hasPlaceLabelAr(place: string): boolean {
  return Boolean(PLACE_LABELS_AR[place]);
}

/** The Arabic names of the application stages. */
export const APPLICATION_STAGE_AR: Record<string, string> = {
  saved: 'محفوظة',
  applied: 'تم التقديم',
  screening: 'فرز أولي',
  interview: 'مقابلة',
  technical: 'مقابلة تقنية',
  final: 'مقابلة نهائية',
  offer: 'عرض عمل',
  rejected: 'مرفوضة',
  withdrawn: 'مسحوبة',
};

/** An application stage in Arabic, or the stage's own key if it is new. */
export function applicationStageAr(stage: string): string {
  return APPLICATION_STAGE_AR[stage.trim().toLowerCase()] ?? stage;
}
