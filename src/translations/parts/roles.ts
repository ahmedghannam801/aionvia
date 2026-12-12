/**
 * The Arabic of the role catalogue, one domain at a time.
 *
 * A role page is reference material: a student reads it to decide what to
 * learn, and may show it to a parent or an interviewer. So this is plain MSA
 * rather than the Egyptian voice the landing page sells in, with everyday
 * words and no term a first-year student would have to look up. Tool and skill
 * names stay in Latin script, because that is how they appear on a CV and in a
 * job advertisement.
 *
 * Two rules from the review: a responsibility starts with a present-tense verb
 * the way the English does, and a level description stays one short sentence.
 *
 * Data domain, approved 12 December.
 */
export const rolesAr: Record<string, string> = {
  // --- Data Analyst -------------------------------------------------------
  'Data Analyst': 'محلّل بيانات',
  'Transforms complex raw datasets into actionable commercial insights, executive dashboards, and statistical models that guide key business decisions.':
    'يحوّل مجموعات البيانات الخام والمعقّدة إلى رؤى تجارية قابلة للتنفيذ، ولوحات معلومات للإدارة، ونماذج إحصائية توجّه القرارات الأساسية في العمل.',
  'Author complex SQL queries to extract, transform, and clean raw data':
    'يكتب استعلامات SQL معقّدة لاستخراج البيانات الخام وتحويلها وتنظيفها',
  'Construct interactive visual dashboards in Tableau, Power BI, or Looker':
    'يبني لوحات معلومات تفاعلية على Tableau أو Power BI أو Looker',
  'Conduct exploratory data analysis and hypothesis testing on user behavior':
    'يجري تحليلاً استكشافياً للبيانات واختبارات فرضيات على سلوك المستخدمين',
  'Present analytical findings to senior stakeholders and business leaders':
    'يعرض نتائج التحليل على الإدارة وأصحاب القرار',
  'Define, track, and maintain business KPIs and metric reporting pipelines':
    'يحدّد مؤشرات الأداء الرئيسية ويتابعها ويحافظ على تقارير المقاييس',
  '1-3 years in quantitative analysis, data reporting, or degree in STEM / Economics':
    'من سنة إلى ثلاث سنوات في تحليل البيانات الكمية أو تقارير البيانات، أو خلفية في العلوم أو الهندسة أو التكنولوجيا أو الاقتصاد',
  '$70,000 - $110,000 / year': '70,000 – 110,000 دولار سنوياً',
  'Customer churn analysis pipeline identifying key drop-off drivers':
    'خط تحليل لفقدان العملاء يحدّد الأسباب الرئيسية للتسرّب',
  'Marketing campaign attribution and ROI automated executive dashboard':
    'لوحة معلومات آلية لإسناد الحملات التسويقية وعائد الاستثمار',
  'Inventory forecasting model optimizing supplier reorder cycles':
    'نموذج تنبؤ بالمخزون يحسّن دورات إعادة الطلب من المورّدين',
  'A published dashboard answering a real business question':
    'لوحة معلومات منشورة تجيب عن سؤال عمل حقيقي',
  'An analysis write-up stating the decision it informed':
    'تحليل مكتوب يوضّح القرار الذي بُني عليه',
  'A reproducible SQL project with documented assumptions':
    'مشروع SQL قابل لإعادة التنفيذ بافتراضات موثّقة',
  'SQL joins, window functions, CTEs, and query optimization':
    'وصلات SQL ودوال النوافذ وعبارات CTE وتحسين الاستعلامات',
  'Interpreting p-values, confidence intervals, and selection bias in tests':
    'تفسير القيم الاحتمالية وفواصل الثقة وتحيز الاختيار في التجارب',
  'Communicating technical data nuances to non-technical stakeholders':
    'شرح تفاصيل البيانات التقنية لغير المتخصصين',
  'Dashboard layout principles and choosing optimal chart encodings':
    'مبادئ تصميم لوحات المعلومات واختيار نوع الرسم البياني الأنسب',
  'Junior Data Analyst': 'محلّل بيانات مبتدئ',
  'Senior Data Analyst': 'محلّل بيانات أول',
  'Analytics Lead': 'قائد تحليلات',
  'Head of Business Intelligence': 'رئيس ذكاء الأعمال',
  'Complete a SQL-for-analytics course and analyse a public dataset':
    'أكمل دورة SQL للتحليل وحلّل مجموعة بيانات عامة',
  'Publish a portfolio of two analyses with written conclusions':
    'انشر ملف أعمال فيه تحليلان مع النتائج المكتوبة',
  'Own a metric definition and the reporting around it':
    'تولَّ تعريف مقياس واحد والتقارير المرتبطة به',
  'Build a self-serve dashboard that a business team uses':
    'ابنِ لوحة معلومات ذاتية يستخدمها فريق عمل فعلاً',
  'Define the analytics roadmap and data strategy':
    'حدّد خارطة طريق التحليلات واستراتيجية البيانات',
  'Lead a team of analysts and grow their capability':
    'قُد فريقاً من المحللين وطوّر قدراتهم',
  'Answers defined questions with correct SQL and a clear chart.':
    'يجيب عن أسئلة محددة باستعلام SQL صحيح ورسم واضح.',
  'Frames ambiguous questions and delivers analysis that changes decisions.':
    'يصوغ الأسئلة الغامضة ويقدّم تحليلاً يغيّر القرارات.',
  'Owns a metric area and the decisions driven by it.':
    'يتولّى مجال مقاييس كاملاً والقرارات المبنية عليه.',
  'Sets the analytics strategy and grows the team.':
    'يضع استراتيجية التحليلات وينمّي الفريق.',

  // --- The labels of a role card ------------------------------------------
  'Responsibilities': 'المسؤوليات',
  'Core skills': 'المهارات الأساسية',
  'Tools': 'الأدوات',
  'Career progression': 'مسار التطور الوظيفي',
  'What the interview covers': 'ما تغطّيه المقابلة',
  'Projects that prove it': 'مشاريع تثبت ذلك',
};
