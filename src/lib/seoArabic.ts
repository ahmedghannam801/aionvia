/**
 * The Arabic twin of every view's title and description.
 *
 * The interface switches to Arabic, the page direction switches, the copy
 * switches — and the browser tab stayed English, because the document title
 * and the meta description were written in one language only. A reader in
 * Arabic mode saw an English tab, an English bookmark and an English share
 * card for the page in front of them.
 *
 * The keys are the view ids from `VIEW_META`, so a view added there without a
 * twin here fails the metadata test rather than silently staying English.
 */

export interface ArabicViewMeta {
  title: string;
  description: string;
}

/** The brand as it is written in Arabic. */
const NAME = 'أيونيفيا';

export const AR_VIEW_META: Record<string, ArabicViewMeta> = {
  landing: {
    title: `${NAME} — حوّل طموحك إلى خطة مهنية`,
    description:
      'أيونيفيا نظام تشغيل مهني بالذكاء الاصطناعي للطلاب والمهنيين في بداية طريقهم: الأهداف والمهارات وخارطة الطريق والسيرة الذاتية والتقديم على الوظائف والتدريب على المقابلات وفرص التطوع في مساحة عمل واحدة ثنائية اللغة.',
  },
  onboarding: {
    title: `جهّز خطتك المهنية | ${NAME}`,
    description:
      'أخبر أيونيفيا بالوظيفة التي تستهدفها، والخبرة التي لديك، والوقت المتاح لك، لتبني حولها خطة مهنية كاملة.',
  },
  dashboard: {
    title: `لوحة التحكم | ${NAME}`,
    description:
      'لوحة تحكم أيونيفيا: أين تقف خطتك الآن، وما الخطوة التالية، وكيف تتقدم مهاراتك وخارطة طريقك وطلباتك.',
  },
  'my-career': {
    title: `مسيرتي المهنية | ${NAME}`,
    description:
      'سجلك المهني في مكان واحد: الوظيفة التي تستهدفها، والمجال الذي تعمل فيه، والتقدم الذي أحرزته حتى الآن.',
  },
  roles: {
    title: `اختر مسارك المهني | ${NAME}`,
    description:
      'اختر الوظيفة التي تستهدفها من كتالوج أيونيفيا، واجعل كل خطوة لاحقة تخدم هذا الاختيار.',
  },
  analysis: {
    title: `تحليل المسار المهني | ${NAME}`,
    description:
      'تحليل لسجلك مقابل الوظيفة التي تستهدفها: ما لديك، وما ينقصك، وما يستحق أن تغلقه أولاً.',
  },
  plan: {
    title: `خطتك المهنية | ${NAME}`,
    description:
      'خطة مسارك المهني: المراحل والمعالم والعمل الذي ينقلك من حيث أنت الآن إلى حيث تريد أن تكون.',
  },
  roadmap: {
    title: `خارطة طريقك | ${NAME}`,
    description:
      'خارطة طريق مهاراتك: المراحل والمهام والمعالم التي تبني القدرات التي تتوقعها الوظيفة المستهدفة.',
  },
  skills: {
    title: `مركز المهارات | ${NAME}`,
    description:
      'تابع مهاراتك، واعرف المستوى الذي وصلت إليه في كل منها، والفجوة بينه وبين ما تتطلبه الوظيفة المستهدفة.',
  },
  assessment: {
    title: `تقييم المهارات | ${NAME}`,
    description: 'قِس المستوى الحقيقي لكل مهارة بتقييم موضوعي، حتى تغلق الفجوة الصحيحة.',
  },
  experiences: {
    title: `الخبرات | ${NAME}`,
    description: 'عملك وتطوعك وتعليمك في سجل واحد، مع الدليل الذي يسند كل بند.',
  },
  'job-discovery': {
    title: `اكتشف الوظائف | ${NAME}`,
    description:
      'وظائف وتدريب مرتبطة بالمهارات التي تطلبها وظيفتك المستهدفة، حتى تقدّم حيث يناسب سجلك.',
  },
  learning: {
    title: `مركز التعلّم | ${NAME}`,
    description:
      'مصادر تعلّم مرتبطة بالفجوات في سجلك: دورات وقوائم فيديو وشروحات ووثائق تغلق فجوة موجودة فعلاً.',
  },
  projects: {
    title: `مشاريعك | ${NAME}`,
    description: 'المشاريع التي تبنيها لملف أعمالك، والمهارة التي يفترض أن يثبتها كل مشروع منها.',
  },
  volunteer: {
    title: `فرص التطوع | ${NAME}`,
    description:
      'فرص تطوع وتدريب وزمالات وبرامج، مرتبة بحسب فجوات المهارات في سجلك أنت.',
  },
  evidence: {
    title: `الأدلة | ${NAME}`,
    description:
      'اجمع الأدلة التي تثبت قدرتك: المستودعات والعروض التجريبية والشهادات والمشاريع والتقييمات.',
  },
  'cv-studio': {
    title: `استوديو السيرة الذاتية | ${NAME}`,
    description:
      'أنشئ سيرتك الذاتية وخصّصها وافحصها مقابل وصف وظيفة حقيقي، مع تحليل التوافق مع أنظمة التتبع والاقتراحات وسجل الإصدارات.',
  },
  documents: {
    title: `المستندات | ${NAME}`,
    description:
      'سيرك الذاتية وخطابات التقديم والشهادات ومستندات ملف أعمالك، مع الإصدارات التي احتفظت بها.',
  },
  jobs: {
    title: `الوظائف والتدريب | ${NAME}`,
    description: 'تابع الوظائف التي تستهدفها والتدريب الذي يجهّزك لها.',
  },
  applications: {
    title: `طلبات التقديم | ${NAME}`,
    description: 'كل طلب وظيفة أرسلته، والمرحلة التي وصل إليها، وما يحدث بعده.',
  },
  interviews: {
    title: `التدريب على المقابلات | ${NAME}`,
    description: 'تدرّب على خطة مقابلة منظمة مبنية على الوظيفة التي تستهدفها.',
  },
  profile: {
    title: `الملف الشخصي | ${NAME}`,
    description:
      'ملفك على أيونيفيا: خبرتك وتعليمك ومهاراتك والعمل الذي أنجزته.',
  },
  activity: {
    title: `النشاط | ${NAME}`,
    description:
      'كل ما فعلته في خارطة طريقك وطلباتك ومقابلاتك ومستنداتك.',
  },
  progress: {
    title: `التقدم | ${NAME}`,
    description:
      'إلى أين وصلت: المهارات التي اكتسبتها، والمعالم التي بلغتها، والعمل الذي ما زال أمامك.',
  },
  settings: {
    title: `الإعدادات | ${NAME}`,
    description:
      'إعدادات حسابك والأمان والخصوصية والإشعارات والواجهة واللغة.',
  },
  admin: {
    title: `الإدارة | ${NAME}`,
    description: 'مركز إدارة أيونيفيا: المستخدمون والكتالوج والمراسلات والتحليلات.',
  },
  referrals: {
    title: `الدعوات | ${NAME}`,
    description: 'رابط دعوتك الشخصي، والأشخاص الذين انضموا عبره.',
  },
};
