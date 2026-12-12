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
    'كيف تُصمَّم لوحة المعلومات وكيف تختار الرسم البياني المناسب',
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


  // --- Technology domain, approved 12 December ---------------------------
  'Frontend Engineer': 'مهندس واجهات أمامية',
  'Builds responsive, high-performance, accessible user interfaces using modern web technologies like React, TypeScript, and state management architectures.':
    'يبني واجهات متجاوبة وعالية الأداء ومتاحة للجميع بتقنيات الويب الحديثة مثل React وTypeScript وأنماط إدارة الحالة.',
  'Architect, develop, and maintain responsive web applications':
    'يصمّم تطبيقات ويب متجاوبة ويطوّرها ويحافظ عليها',
  'Translate design wireframes and UX flows into clean, modular components':
    'يحوّل مخططات التصميم ومسارات تجربة المستخدم إلى مكوّنات نظيفة قابلة لإعادة الاستخدام',
  'Optimize application performance, core web vitals, and network latency':
    'يحسّن أداء التطبيق ومؤشرات Core Web Vitals وزمن استجابة الشبكة',
  'Implement robust automated tests (unit, integration, and e2e)':
    'يكتب اختبارات آلية قوية: وحدة وتكامل واختبارات من طرف إلى طرف',
  'Collaborate with product designers, backend engineers, and product managers':
    'يعمل مع مصممي المنتج ومهندسي الخلفية ومديري المنتج',
  '2-4 years of professional web development experience or equivalent demonstrable production projects':
    'من سنتين إلى أربع سنوات في تطوير الويب، أو مشاريع إنتاجية موثّقة تعادل ذلك',
  '$85,000 - $135,000 / year': '85,000 – 135,000 دولار سنوياً',
  'Junior Frontend Developer': 'مطوّر واجهات مبتدئ',
  'Mid Frontend Engineer': 'مهندس واجهات',
  'Senior Frontend Engineer': 'مهندس واجهات أول',
  'Lead UI Architect': 'قائد تصميم واجهات',
  'Staff Engineer / Engineering Manager': 'Staff Engineer أو مدير هندسة',

  'Software Engineer': 'مهندس برمجيات',
  'A generalist software engineering role covering application design, implementation, testing and maintenance across a product or platform.':
    'دور عام في هندسة البرمجيات يشمل تصميم التطبيق وتنفيذه واختباره وصيانته داخل منتج أو منصة.',
  'Implement and maintain application features across the stack':
    'ينفّذ ميزات التطبيق ويحافظ عليها عبر طبقات النظام',
  'Write automated tests and keep the build green':
    'يكتب اختبارات آلية ويحافظ على نجاح البناء',
  'Review code and raise the quality bar across the team':
    'يراجع الكود ويرفع مستوى الجودة في الفريق',
  'Diagnose and fix production defects with clear root-cause analysis':
    'يشخّص عيوب الإنتاج ويصلحها بتحليل واضح للسبب الجذري',
  'Participate in design reviews and technical planning':
    'يشارك في مراجعات التصميم والتخطيط التقني',
  '0-2 years of professional engineering experience, or a strong portfolio and degree/project evidence':
    'من صفر إلى سنتين من الخبرة الهندسية، أو ملف أعمال قوي مع شهادة أو مشاريع موثّقة',
  '$75,000 - $120,000 / year': '75,000 – 120,000 دولار سنوياً',
  'Graduate Software Engineer': 'مهندس برمجيات حديث التخرج',
  'Senior Software Engineer': 'مهندس برمجيات أول',
  'Engineering Manager': 'مدير هندسة',

  'Quality Assurance Engineer': 'مهندس ضمان الجودة',
  'Protects product quality through test strategy, automated test suites, exploratory testing and defect analysis that reaches root cause.':
    'يحمي جودة المنتج بخطة اختبار ومجموعات اختبارات آلية واختبار استكشافي وتحليل للعيوب يصل إلى السبب الجذري.',
  'Design and maintain automated regression suites across the product':
    'يصمّم مجموعات اختبارات انحدار آلية ويحافظ عليها في كل المنتج',
  'Plan and execute test cycles covering functional, integration and acceptance criteria':
    'يخطّط دورات الاختبار وينفّذها، ويغطي فيها الشروط الوظيفية والتكامل ومعايير القبول',
  'Investigate defects, isolate root causes and guard against recurrence':
    'يحقّق في العيوب ويعزل أسبابها الجذرية ويمنع تكرارها',
  'Define quality gates and release readiness criteria with the delivery team':
    'يحدّد مع فريق التسليم بوابات الجودة ومعايير جاهزية الإصدار',
  'Coach developers on testing practices and testability':
    'يدرّب المطوّرين على ممارسات الاختبار وقابلية الاختبار',
  '1-3 years in software testing, or a strong QA portfolio':
    'من سنة إلى ثلاث سنوات في اختبار البرمجيات، أو ملف أعمال قوي في ضمان الجودة',
  '$65,000 - $110,000 / year': '65,000 – 110,000 دولار سنوياً',
  'QA Engineer': 'مهندس ضمان جودة',
  'Senior QA Engineer': 'مهندس ضمان جودة أول',
  'QA Lead': 'قائد ضمان الجودة',
  'Head of Quality': 'رئيس الجودة',

  'Cloud & DevOps Engineer': 'مهندس سحابة وDevOps',
  'Automates cloud infrastructure provisioning, CI/CD deployment pipelines, system observability, and security posture across enterprise environments.':
    'يبني البنية السحابية آلياً وخطوط النشر CI/CD ومراقبة الأنظمة والوضع الأمني في بيئات المؤسسات.',
  'Define infrastructure as code using Terraform or CloudFormation':
    'يعرّف البنية التحتية ككود باستخدام Terraform أو CloudFormation',
  'Maintain Kubernetes clusters, container registries, and networking':
    'يحافظ على عناقيد Kubernetes وسجلات الحاويات والشبكات',
  'Construct automated CI/CD pipelines with security scanning and rollbacks':
    'يبني خطوط CI/CD آلية تتضمن فحص الأمان والرجوع السريع عن الإصدار',
  'Implement central logging, metrics alerting, and distributed tracing':
    'ينفّذ تسجيلاً مركزياً وتنبيهات للمقاييس وتتبّعاً موزّعاً',
  'Ensure high availability, disaster recovery, and cloud cost governance':
    'يضمن توفّراً عالياً واستعادة بعد الكوارث وضبطاً لتكاليف السحابة',
  '2-5 years in infrastructure engineering, sysadmin, or backend development':
    'من سنتين إلى خمس سنوات في هندسة البنية التحتية أو إدارة الأنظمة أو تطوير الخلفية',
  '$105,000 - $160,000 / year': '105,000 – 160,000 دولار سنوياً',
  'Systems Administrator': 'مدير أنظمة',
  'DevOps Engineer': 'مهندس DevOps',
  'Senior Cloud Architect': 'مهندس سحابة أول',
  'Director of Infrastructure': 'مدير البنية التحتية',

  'Full-Stack Engineer': 'مهندس واجهات وخلفية',
  'Designs, implements, and maintains end-to-end applications spanning client-side interfaces, server-side APIs, database schemas, and cloud deployment pipelines.':
    'يصمّم تطبيقات متكاملة وينفّذها ويحافظ عليها، من واجهات المستخدم إلى واجهات البرمجة في الخادم وقواعد البيانات وخطوط النشر السحابي.',
  'Design clean RESTful and GraphQL APIs with comprehensive input validation':
    'يصمّم واجهات برمجة RESTful وGraphQL نظيفة مع تحقّق كامل من المدخلات',
  'Develop reactive frontend interfaces connected to reliable backends':
    'يطوّر واجهات أمامية تفاعلية متصلة بخلفيات موثوقة',
  'Model relational and document database schemas with indexes and migrations':
    'يصمّم مخططات قواعد بيانات علائقية ومستندية بالفهارس والترحيلات',
  'Implement authentication, authorization (RBAC), and session management':
    'ينفّذ المصادقة والتصريح بالأدوار (RBAC) وإدارة الجلسات',
  'Deploy containerized services to cloud infrastructure':
    'ينشر خدمات في حاويات على البنية السحابية',
  '2-5 years across both frontend frameworks and backend service architectures':
    'من سنتين إلى خمس سنوات بين أطر الواجهة الأمامية ومعماريات خدمات الخلفية',
  '$95,000 - $150,000 / year': '95,000 – 150,000 دولار سنوياً',
  'Junior Software Engineer': 'مهندس برمجيات مبتدئ',
  'Senior Full-Stack Engineer': 'مهندس واجهات وخلفية أول',
  'Principal Architect': 'معماري رئيسي',
  'VP of Engineering': 'نائب رئيس الهندسة',

  'Mobile Engineer': 'مهندس تطبيقات جوال',
  'Builds and maintains mobile applications for iOS and Android, covering the full lifecycle from local storage to release and crash monitoring.':
    'يبني تطبيقات iOS وAndroid ويحافظ عليها، ويغطي دورة حياتها كاملة من التخزين المحلي إلى الإصدار ومتابعة الأعطال.',
  'Develop mobile features for both iOS and Android from shared or native codebases':
    'يطوّر ميزات الجوال على iOS وAndroid من كود مشترك أو كود أصلي',
  'Manage local data persistence, offline behaviour and sync conflicts':
    'يدير حفظ البيانات محلياً والعمل دون اتصال وتعارضات المزامنة',
  'Instrument and improve app startup time, memory use and crash-free sessions':
    'يقيس وقت بدء التطبيق واستهلاك الذاكرة والجلسات الخالية من الأعطال ويحسّنها',
  'Handle app store submission, release notes and staged rollouts':
    'يتولّى النشر على متاجر التطبيقات وملاحظات الإصدار والإطلاق التدريجي',
  'Respond to store reviews and user feedback through regular updates':
    'يرد على تقييمات المتجر وملاحظات المستخدمين بتحديثات منتظمة',
  '2-4 years building and shipping mobile applications':
    'من سنتين إلى أربع سنوات في بناء تطبيقات الجوال وإصدارها',
  '$85,000 - $140,000 / year': '85,000 – 140,000 دولار سنوياً',
  'Junior Mobile Developer': 'مطوّر تطبيقات جوال مبتدئ',
  'Senior Mobile Engineer': 'مهندس تطبيقات جوال أول',
  'Head of Mobile': 'رئيس تطبيقات الجوال',

  'Site Reliability Engineer': 'مهندس موثوقية الأنظمة',
  'Keeps production systems healthy and available by defining service objectives, building observability, and making infrastructure failure boring.':
    'يحافظ على صحة أنظمة الإنتاج وتوفّرها بتحديد أهداف مستوى الخدمة وبناء المراقبة، ويجعل أعطال البنية أمراً روتينياً لا أزمة.',
  'Define and defend service level objectives and error budgets with product teams':
    'يحدّد أهداف مستوى الخدمة وميزانيات الخطأ ويدافع عنها مع فرق المنتج',
  'Build dashboards, alerts and on-call rotations that surface real user impact':
    'يبني لوحات المعلومات والتنبيهات ونوبات الاستدعاء التي تُظهر الأثر الحقيقي على المستخدم',
  'Run incident response, write post-mortems and land durable follow-up actions':
    'يدير الاستجابة للحوادث ويكتب التحليلات اللاحقة وينفّذ الإجراءات التصحيحية',
  'Reduce toil through automation and capacity engineering':
    'يقلّل العمل اليدوي المتكرر بالأتمتة وهندسة السعة',
  'Lead blameless post-incident reviews and share learning across teams':
    'يقود مراجعات ما بعد الحادث دون لوم ويشارك الدروس بين الفرق',
  '3-6 years in SRE, DevOps or backend engineering with production ownership':
    'من ثلاث إلى ست سنوات في هندسة الموثوقية أو DevOps أو تطوير الخلفية مع مسؤولية أنظمة الإنتاج',
  '$120,000 - $180,000 / year': '120,000 – 180,000 دولار سنوياً',
  'Director of Reliability': 'مدير الموثوقية',

  'AI / Machine Learning Engineer': 'مهندس ذكاء اصطناعي وتعلّم آلي',
  'Develops, tunes, evaluates, and deploys machine learning models and LLM-powered applications into scalable production environments.':
    'يطوّر نماذج التعلّم الآلي ويضبطها ويقيّمها وينشرها، ويبني تطبيقات تعتمد على النماذج اللغوية الكبيرة في بيئات إنتاج قابلة للتوسّع.',
  'Design, train, and fine-tune machine learning and deep learning models':
    'يصمّم نماذج التعلّم الآلي والتعلّم العميق ويدرّبها ويضبطها',
  'Build end-to-end LLM pipelines utilizing retrieval, embeddings, and vector databases':
    'يبني خطوط نماذج لغوية كاملة بالاسترجاع والتضمينات وقواعد البيانات المتجهية',
  'Optimize inference latency, memory consumption, and GPU utilization':
    'يحسّن زمن الاستدلال واستهلاك الذاكرة واستخدام GPU',
  'Establish automated model evaluation, drift detection, and monitoring':
    'ينشئ تقييماً آلياً للنماذج وكشف الانحراف ومراقبتها',
  'Deploy containerized ML microservices via REST/gRPC endpoints':
    'ينشر خدمات تعلّم آلي في حاويات عبر نقاط REST أو gRPC',
  '2-4 years in Python software engineering with applied machine learning or generative AI projects':
    'من سنتين إلى أربع سنوات في هندسة برمجيات Python مع تعلّم آلي تطبيقي أو مشاريع ذكاء اصطناعي توليدي',
  '$120,000 - $185,000 / year': '120,000 – 185,000 دولار سنوياً',
  'Associate ML Engineer': 'مهندس تعلّم آلي مساعد',
  'AI/ML Engineer': 'مهندس ذكاء اصطناعي وتعلّم آلي',
  'Senior AI Engineer': 'مهندس ذكاء اصطناعي أول',
  'Head of AI': 'رئيس الذكاء الاصطناعي',

  'Data Scientist': 'عالم بيانات',
  'Builds statistical and machine-learning models to answer open-ended business questions and translates model output into decisions people can act on.':
    'يبني نماذج إحصائية وتعلّم آلي للإجابة عن أسئلة عمل مفتوحة، ويترجم مخرجات النموذج إلى قرارات يمكن للناس تنفيذها.',
  'Design experiments and analyses that answer open-ended business questions':
    'يصمّم تجارب وتحليلات تجيب عن أسئلة عمل مفتوحة',
  'Build, validate and document predictive and causal models':
    'يبني النماذج التنبؤية والسببية ويتحقق منها ويوثّقها',
  'Quantify uncertainty and communicate model limitations honestly':
    'يقيس عدم اليقين ويشرح حدود النموذج بصراحة',
  'Partner with engineers to move models from analysis into production':
    'يعمل مع المهندسين لنقل النماذج من التحليل إلى الإنتاج',
  'Review analyses for methodology, bias and unintended consequences':
    'يراجع التحليلات من حيث المنهجية والتحيز والآثار غير المقصودة',
  '2-5 years in applied statistics, quantitative research or modelling':
    'من سنتين إلى خمس سنوات في الإحصاء التطبيقي أو البحث القائم على البيانات أو النمذجة',
  '$95,000 - $155,000 / year': '95,000 – 155,000 دولار سنوياً',
  'Senior Data Scientist': 'عالم بيانات أول',
  'Principal Data Scientist': 'عالم بيانات رئيسي',
  'Head of Data Science': 'رئيس علوم البيانات',

  'Analytics Engineer': 'مهندس تحليلات',
  'Builds the modelled data layer that turns raw events and business definitions into reliable, tested, reusable metrics for every team.':
    'يبني طبقة البيانات المُنمذجة التي تحوّل الأحداث الخام وتعريفات العمل إلى مقاييس موثوقة ومختبرة وقابلة لإعادة الاستخدام لكل فريق.',
  'Model raw data into clean, documented and tested transformation layers':
    'يحوّل البيانات الخام إلى طبقات تحويل نظيفة وموثّقة ومختبَرة',
  'Implement business metric definitions once so every team reports the same number':
    'ينفّذ تعريفات مقاييس العمل مرة واحدة ليبلغ كل فريق الرقم نفسه',
  'Maintain data pipelines for freshness, correctness and cost':
    'يحافظ على خطوط البيانات من حيث حداثتها وصحتها وتكلفتها',
  'Partner with analysts and stakeholders to define and version core metrics':
    'يعمل مع المحللين وفرق العمل لتحديد المقاييس الأساسية وإدارة إصداراتها',
  'Build self-service datasets so teams can answer their own questions':
    'يبني مجموعات بيانات جاهزة يستخدمها الفريق بنفسه للإجابة عن أسئلته',
  '2-4 years in data engineering, analytics engineering or BI development':
    'من سنتين إلى أربع سنوات في هندسة البيانات أو هندسة التحليلات أو تطوير ذكاء الأعمال',
  'Senior Analytics Engineer': 'مهندس تحليلات أول',
  'Lead Analytics Engineer': 'قائد هندسة تحليلات',
  'Head of Data': 'رئيس البيانات',

  'Business Intelligence Analyst': 'محلّل ذكاء أعمال',
  'Turns organisational data into reporting and decision support through semantic models, dashboards and recurring performance reviews.':
    'يحوّل بيانات المؤسسة إلى تقارير ودعم للقرار عبر نماذج دلالية ولوحات معلومات ومراجعات أداء دورية.',
  'Model business data into semantic layers consumed by reporting tools':
    'يحوّل بيانات العمل إلى طبقات دلالية تستهلكها أدوات التقارير',
  'Build and maintain dashboards for recurring business reviews':
    'يبني لوحات معلومات للمراجعات الدورية ويحافظ عليها',
  'Reconcile figures against source systems and explain variances':
    'يطابق الأرقام مع الأنظمة المصدرية ويشرح الفروق',
  'Design scorecards that match how the business is actually managed':
    'يصمّم بطاقات أداء تطابق طريقة إدارة العمل الفعلية',
  'Partner with business owners to define and refine key performance indicators':
    'يعمل مع مسؤولي العمل لتحديد مؤشرات الأداء الرئيسية وتحسينها',
  '1-3 years in BI, reporting or commercial analysis':
    'من سنة إلى ثلاث سنوات في ذكاء الأعمال أو التقارير أو التحليل التجاري',
  '$65,000 - $105,000 / year': '65,000 – 105,000 دولار سنوياً',
  'Junior BI Analyst': 'محلّل ذكاء أعمال مبتدئ',
  'Senior BI Analyst': 'محلّل ذكاء أعمال أول',

  // --- Salary bands and experience lines, swept across the catalogue ----
  '$80,000 - $125,000 / year': '80,000 – 125,000 دولار سنوياً',
  '$85,000 - $145,000 / year': '85,000 – 145,000 دولار سنوياً',
  '$80,000 - $130,000 / year': '80,000 – 130,000 دولار سنوياً',
  '$80,000 - $135,000 / year': '80,000 – 135,000 دولار سنوياً',
  '$50,000 - $85,000 / year': '50,000 – 85,000 دولار سنوياً',
  '$55,000 - $95,000 / year': '55,000 – 95,000 دولار سنوياً',
  '$100,000 - $160,000 / year': '100,000 – 160,000 دولار سنوياً',
  '$75,000 - $130,000 / year': '75,000 – 130,000 دولار سنوياً',
  '$90,000 - $145,000 / year': '90,000 – 145,000 دولار سنوياً',
  '$50,000 - $90,000 / year': '50,000 – 90,000 دولار سنوياً',
  '$45,000 - $80,000 / year': '45,000 – 80,000 دولار سنوياً',
  '$42,000 - $72,000 / year': '42,000 – 72,000 دولار سنوياً',
  '$70,000 - $120,000 / year': '70,000 – 120,000 دولار سنوياً',
  '$60,000 - $100,000 / year': '60,000 – 100,000 دولار سنوياً',
  '$85,000 - $160,000 / year': '85,000 – 160,000 دولار سنوياً',
  'Varies widely — typically $0 - $200,000+ / year': 'يتباين كثيراً — عادةً من 0 إلى أكثر من 200,000 دولار سنوياً',
  '$70,000 - $115,000 / year': '70,000 – 115,000 دولار سنوياً',
  '$55,000 - $90,000 / year': '55,000 – 90,000 دولار سنوياً',
  '$40,000 - $65,000 / year': '40,000 – 65,000 دولار سنوياً',
  '$70,000 - $140,000 / year': '70,000 – 140,000 دولار سنوياً',
  '$65,000 - $120,000 / year': '65,000 – 120,000 دولار سنوياً',
  '$60,000 - $105,000 / year': '60,000 – 105,000 دولار سنوياً',
  '$45,000 - $110,000 / year (base + commission)': '45,000 – 110,000 دولار سنوياً (راتب أساسي وعمولة)',
  '$70,000 - $140,000 / year (base + commission)': '70,000 – 140,000 دولار سنوياً (راتب أساسي وعمولة)',
  '$48,000 - $82,000 / year': '48,000 – 82,000 دولار سنوياً',
  '$75,000 - $125,000 / year': '75,000 – 125,000 دولار سنوياً',
  '$48,000 - $85,000 / year': '48,000 – 85,000 دولار سنوياً',
  '$45,000 - $78,000 / year': '45,000 – 78,000 دولار سنوياً',
  '$55,000 - $92,000 / year': '55,000 – 92,000 دولار سنوياً',
  '$32,000 - $55,000 / year': '32,000 – 55,000 دولار سنوياً',
  '$40,000 - $70,000 / year': '40,000 – 70,000 دولار سنوياً',
  '$38,000 - $70,000 / year': '38,000 – 70,000 دولار سنوياً',
  '$40,000 - $72,000 / year': '40,000 – 72,000 دولار سنوياً',
  '$42,000 - $78,000 / year': '42,000 – 78,000 دولار سنوياً',
  '$35,000 - $60,000 / year': '35,000 – 60,000 دولار سنوياً',
  '$65,000 - $115,000 / year': '65,000 – 115,000 دولار سنوياً',
  '$58,000 - $105,000 / year': '58,000 – 105,000 دولار سنوياً',
  '$60,000 - $110,000 / year': '60,000 – 110,000 دولار سنوياً',
  '$38,000 - $62,000 / year': '38,000 – 62,000 دولار سنوياً',
  '$38,000 - $65,000 / year': '38,000 – 65,000 دولار سنوياً',
  '$62,000 - $105,000 / year': '62,000 – 105,000 دولار سنوياً',
  '$58,000 - $100,000 / year': '58,000 – 100,000 دولار سنوياً',

  '1-3 years in IT administration, networking, or cybersecurity operations': 'من سنة إلى ثلاث سنوات في إدارة أنظمة تقنية المعلومات أو الشبكات أو عمليات الأمن السيبراني',
  '4-7 years in application, cloud or product security engineering': 'من أربع إلى سبع سنوات في هندسة أمن التطبيقات أو السحابة أو المنتج',
  '2-5 years in security assurance, IT audit or risk advisory': 'من سنتين إلى خمس سنوات في ضمان الأمن أو تدقيق أنظمة المعلومات أو استشارات المخاطر',
  '2-4 years designing web or mobile digital products with a published portfolio': 'من سنتين إلى أربع سنوات في تصميم منتجات رقمية على الويب أو الجوال، مع ملف أعمال منشور',
  '2-5 years designing shipped digital products, with a portfolio': 'من سنتين إلى خمس سنوات في تصميم منتجات رقمية أُطلقت فعلاً، مع ملف أعمال',
  '1-3 years in graphic design, or a strong paid or academic portfolio': 'من سنة إلى ثلاث سنوات في التصميم الجرافيكي، أو ملف أعمال قوي مدفوع أو أكاديمي',
  '3-5 years in brand or visual identity design': 'من ثلاث إلى خمس سنوات في تصميم العلامات أو الهوية البصرية',
  '2-4 years producing motion and video work': 'من سنتين إلى أربع سنوات في إنتاج أعمال الموشن والفيديو',
  '2-5 years in product management, consulting, UX research, or technical lead roles': 'من سنتين إلى خمس سنوات في إدارة المنتج أو الاستشارات أو أبحاث تجربة المستخدم أو قيادة تقنية',
  '1-4 years in product ownership, project coordination or a delivery team': 'من سنة إلى أربع سنوات في ملكية المنتج أو تنسيق المشاريع أو فريق تسليم',
  '3-6 years in programme or project management, ideally in a technical organisation': 'من ثلاث إلى ست سنوات في إدارة البرامج أو المشاريع، ويفضّل في مؤسسة تقنية',
  '4-7 years in marketing with ownership of budget and results': 'من أربع إلى سبع سنوات في التسويق مع مسؤولية الميزانية والنتائج',
  '1-3 years in digital marketing or performance marketing': 'من سنة إلى ثلاث سنوات في التسويق الرقمي أو تسويق الأداء',
  '1-4 years in SEO, content strategy or organic growth': 'من سنة إلى أربع سنوات في تحسين محركات البحث أو استراتيجية المحتوى أو النمو العضوي',
  '1-3 years writing for a brand, publication or in-house team': 'من سنة إلى ثلاث سنوات في الكتابة لعلامة تجارية أو منشور أو فريق داخلي',
  '1-3 years managing social channels for a brand or organisation': 'من سنة إلى ثلاث سنوات في إدارة قنوات التواصل الاجتماعي لعلامة أو مؤسسة',
  '3-6 years in brand management, brand strategy or brand marketing': 'من ثلاث إلى ست سنوات في إدارة العلامة أو استراتيجيتها أو تسويقها',
  '3-6 years in product marketing, product management or go-to-market': 'من ثلاث إلى ست سنوات في تسويق المنتج أو إدارته أو إطلاقه إلى السوق',
  '1-4 years in business analysis, process improvement or operational analysis': 'من سنة إلى أربع سنوات في تحليل الأعمال أو تحسين العمليات أو التحليل التشغيلي',
  '2-5 years in consulting, strategy, corporate development or a fast-moving analytical function': 'من سنتين إلى خمس سنوات في الاستشارات أو الاستراتيجية أو تطوير الأعمال المؤسسي أو وظيفة تحليلية سريعة الإيقاع',
  '3-6 years in operations, service delivery or production management': 'من ثلاث إلى ست سنوات في العمليات أو تقديم الخدمة أو إدارة الإنتاج',
  '2-5 years managing projects, ideally in a fast-moving delivery environment': 'من سنتين إلى خمس سنوات في إدارة المشاريع، ويفضّل في بيئة تسليم سريعة',
  '3-6 years in business development, partnerships or commercial roles': 'من ثلاث إلى ست سنوات في تطوير الأعمال أو الشراكات أو الأدوار التجارية',
  'No fixed requirement — typically built through freelance work, contracting or a first business': 'لا يوجد شرط محدد — يُبنى عادةً بالعمل الحر أو التعاقد أو تأسيس أول مشروع',
  '3-6 years in supply chain, planning, procurement or logistics': 'من ثلاث إلى ست سنوات في سلسلة التوريد أو التخطيط أو المشتريات أو الخدمات اللوجستية',
  '1-4 years in demand or supply planning': 'من سنة إلى أربع سنوات في تخطيط الطلب أو العرض',
  '1-4 years in procurement, purchasing or sourcing': 'من سنة إلى أربع سنوات في المشتريات أو التوريد أو التوريد الخارجي',
  '0-2 years in logistics, shipping, warehousing or distribution': 'من صفر إلى سنتين في الخدمات اللوجستية أو الشحن أو التخزين أو التوزيع',
  '1-4 years in FP&A, finance, commercial analysis or audit': 'من سنة إلى أربع سنوات في التخطيط المالي والتحليل أو المالية أو التحليل التجاري أو التدقيق',
  '1-4 years in accounting, bookkeeping or financial administration': 'من سنة إلى أربع سنوات في المحاسبة أو مسك الدفاتر أو الإدارة المالية',
  '2-5 years in financial planning, wealth advisory or investment analysis': 'من سنتين إلى خمس سنوات في التخطيط المالي أو الاستشارات المالية أو تحليل الاستثمار',
  '1-4 years in investment research, equity research or corporate finance': 'من سنة إلى أربع سنوات في بحوث الاستثمار أو بحوث الأسهم أو تمويل الشركات',
  '2-5 years in tax compliance, advisory or accounting': 'من سنتين إلى خمس سنوات في الامتثال الضريبي أو الاستشارات الضريبية أو المحاسبة',
  '1-4 years in treasury, treasury operations or financial control': 'من سنة إلى أربع سنوات في الخزينة أو عملياتها أو الرقابة المالية',
  '0-3 years in sales, with a trackable pipeline record': 'من صفر إلى ثلاث سنوات في المبيعات، مع سجل يمكن تتبعه لفرص البيع',
  '3-6 years closing progressively larger deals': 'من ثلاث إلى ست سنوات في إتمام صفقات تتزايد قيمتها',
  '2-4 years in sales operations, revenue operations or business analysis': 'من سنتين إلى أربع سنوات في عمليات المبيعات أو عمليات الإيرادات أو تحليل الأعمال',
  '2-5 years in customer success, account management or customer support': 'من سنتين إلى خمس سنوات في نجاح العملاء أو إدارة الحسابات أو دعم العملاء',
  '1-4 years recruiting or talent acquisition, ideally including technical hiring': 'من سنة إلى أربع سنوات في التوظيف أو استقطاب المواهب، ويفضّل مع توظيف تقني',
  '3-6 years in talent acquisition with process ownership': 'من ثلاث إلى ست سنوات في استقطاب المواهب مع مسؤولية العمليات',
  '1-4 years in HR operations, people administration or employee relations': 'من سنة إلى أربع سنوات في عمليات الموارد البشرية أو إدارة شؤون الموظفين أو علاقات العاملين',
  '4-7 years in HR with business partnering responsibility': 'من أربع إلى سبع سنوات في الموارد البشرية مع مسؤولية الشراكة مع الأعمال',
  '1-4 years in learning and development, training or instructional design': 'من سنة إلى أربع سنوات في التعلّم والتطوير أو التدريب أو تصميم المواد التدريبية',
  '2-5 years in compensation, benefits, rewards or total rewards': 'من سنتين إلى خمس سنوات في التعويضات أو المزايا أو إجمالي المكافآت',
  '1-4 years in people operations, HR administration or payroll operations': 'من سنة إلى أربع سنوات في عمليات الأفراد أو إدارة الموارد البشرية أو عمليات الرواتب',
  '1-4 years in HR analytics, people analytics or reporting': 'من سنة إلى أربع سنوات في تحليلات الموارد البشرية أو تحليلات الأفراد أو التقارير',
  'Recognised nursing qualification and active registration with the relevant nursing regulator': 'مؤهل تمريض معتمد وتسجيل ساري لدى الجهة التنظيمية المختصة بالتمريض',
  '0-2 years with a recognised medical assisting qualification': 'من صفر إلى سنتين مع مؤهل معتمد في المساعدة الطبية',
  '1-4 years in healthcare administration, practice management or medical secretarial work': 'من سنة إلى أربع سنوات في إدارة الرعاية الصحية أو إدارة العيادات أو السكرتارية الطبية',
  '0-2 years with a recognised pharmacy technician qualification and registration': 'من صفر إلى سنتين مع مؤهل معتمد وتسجيل كفني صيدلة',
  '2-5 years in public health, epidemiology or health data analysis': 'من سنتين إلى خمس سنوات في الصحة العامة أو علم الأوبئة أو تحليل البيانات الصحية',
  'Recognised teaching qualification and registration with the relevant education authority': 'مؤهل تعليمي معتمد وتسجيل لدى الجهة التعليمية المختصة',
  'Teaching qualification and registration with a secondary subject specialism': 'مؤهل تعليمي وتسجيل مع تخصص في مادة للمرحلة الثانوية',
  'Teaching qualification plus SEN specialism and registration': 'مؤهل تعليمي مع تخصص في الاحتياجات التعليمية الخاصة وتسجيل',
  '2-5 years in curriculum design, instructional design or training development': 'من سنتين إلى خمس سنوات في تصميم المناهج أو تصميم المواد التدريبية أو تطوير التدريب',
  '1-4 years in training delivery, facilitation or coaching': 'من سنة إلى أربع سنوات في تقديم التدريب أو التيسير أو التدريب الفردي',
  'Paralegal qualification and 2-4 years of legal support experience': 'مؤهل مساعد قانوني ومن سنتين إلى أربع سنوات خبرة في الدعم القانوني',
  '3-6 years in contract management, commercial legal or procurement contracting': 'من ثلاث إلى ست سنوات في إدارة العقود أو القانون التجاري أو التعاقد في المشتريات',
  '2-5 years in compliance, risk, audit or regulatory affairs': 'من سنتين إلى خمس سنوات في الامتثال أو المخاطر أو التدقيق أو الشؤون التنظيمية',
  '2-5 years in risk, credit risk, enterprise risk or assurance': 'من سنتين إلى خمس سنوات في المخاطر أو مخاطر الائتمان أو مخاطر المؤسسة أو الضمان',
  '1-3 years in bookkeeping or accounts administration': 'من سنة إلى ثلاث سنوات في مسك الدفاتر أو إدارة الحسابات',
  '0-2 years in audit, assurance or a finance team': 'من صفر إلى سنتين في التدقيق أو الضمان أو فريق مالي',
  '1-4 years of mechanical engineering experience': 'من سنة إلى أربع سنوات خبرة في الهندسة الميكانيكية',
  '1-4 years of civil or structural engineering experience': 'من سنة إلى أربع سنوات خبرة في الهندسة المدنية أو الإنشائية',
  '1-4 years of electrical engineering experience': 'من سنة إلى أربع سنوات خبرة في الهندسة الكهربائية',
  '1-4 years in process, manufacturing or production engineering': 'من سنة إلى أربع سنوات في هندسة العمليات أو التصنيع أو الإنتاج',
  '2-5 years in quality engineering, assurance or validation': 'من سنتين إلى خمس سنوات في هندسة الجودة أو ضمانها أو التحقق منها',
  '2-5 years of architectural practice, with professional registration where required': 'من سنتين إلى خمس سنوات في الممارسة المعمارية، مع تسجيل مهني حيث يُطلب',  '0-2 years in a legal environment, or a paralegal qualification':
    'من صفر إلى سنتين في بيئة قانونية، أو مؤهل مساعد قانوني',

  'Product / UI-UX Designer': 'مصمم منتج / واجهة وتجربة المستخدم',
  'Researches user needs, crafts intuitive interaction architectures, and engineers design systems that deliver delightful, accessible digital experiences.':
    'يدرس احتياجات المستخدمين، ويصمّم هياكل تفاعل سهلة الفهم، ويبني أنظمة تصميم تقدّم تجارب رقمية ممتعة ومتاحة للجميع.',
  'Product Designer': 'مصمم منتجات',
  'Designs the end-to-end experience of a digital product, from the problem framing and research through to shipped, tested interfaces.':
    'يصمّم تجربة منتج رقمي من طرف إلى طرف، من صياغة المشكلة والبحث إلى واجهات تم إطلاقها واختبارها.',
  'Graphic Designer': 'مصمم جرافيك',
  'Creates visual communication across print and digital — from brand identity and campaign artwork to production-ready files for press and packaging.':
    'يصنع تواصلاً بصرياً مطبوعاً ورقمياً: من هوية العلامة وأعمال الحملات إلى ملفات جاهزة للطباعة والتغليف.',
  'Brand Designer': 'مصمم علامات تجارية',
  'Builds and evolves brand identities, from positioning and naming through to the visual and verbal system applied across every touchpoint.':
    'يبني هويات العلامات ويطوّرها، من تحديد مكانة العلامة وتسميتها إلى النظام البصري واللفظي المطبّق في كل نقطة تواصل.',
  'Motion & Video Designer': 'مصمم موشن وجيديو',
  'Produces motion graphics, explainer animation and video content that communicate clearly and hold attention across formats.':
    'ينتج موشن جرافيك ورسوماً متحركة وفيديوهات شرح تنقل الفكرة بوضوح وتحافظ على الانتباه في مختلف الصيغ.',

  'Product Manager': 'مدير منتج',
  'Leads cross-functional product discovery, roadmapping, backlog prioritization, and launch execution to deliver impactful user experiences and commercial outcomes.':
    'يقود اكتشاف المنتج مع فرق متعددة التخصصات، ويضع خارطة المنتج، ويرتّب أولويات قائمة الأعمال، وينفّذ الإطلاق، ليقدّم تجارب مستخدم مؤثرة ونتائج تجارية.',
  'Product Owner': 'مالك المنتج',
  'Owns the clarity of a product backlog, turning strategy and user needs into ordered, well-understood work the team can deliver.':
    'يتولّى وضوح قائمة أعمال المنتج، ويحوّل الاستراتيجية واحتياجات المستخدمين إلى عمل مرتّب ومفهوم يستطيع الفريق تنفيذه.',
  'Program Manager': 'مدير برامج',
  'Coordinates complex, multi-team programmes so that dependencies, risk and communication stay managed across a portfolio of work.':
    'ينسّق برامج معقّدة تشمل فرقاً متعددة، بحيث تبقى الاعتماديات والمخاطر والتواصل تحت السيطرة عبر مجموعة الأعمال.',
  'Product Marketing Manager': 'مدير تسويق المنتج',
  'Sits between product, sales and marketing — owning the positioning, messaging, launches and market insight that make a product sell.':
    'يقف بين المنتج والمبيعات والتسويق: يتولّى تحديد مكانة المنتج ورسائله وإطلاقاته وفهم السوق الذي يجعله يُباع.',

  'Marketing Manager': 'مدير تسويق',
  'Owns the marketing plan for a product or brand, allocating budget across channels and holding the team to measurable commercial outcomes.':
    'يتولّى خطة تسويق منتج أو علامة، ويوزّع الميزانية على القنوات، ويلزم الفريق بنتائج تجارية قابلة للقياس.',
  'Digital Marketing Specialist': 'أخصائي تسويق رقمي',
  'Runs the day-to-day digital acquisition engine across paid, email, social and search, optimising against cost and quality targets.':
    'يدير محرّك جذب العملاء الرقمي يومياً عبر الإعلانات المدفوعة والبريد والتواصل الاجتماعي والبحث، ويحسّنه وفق أهداف التكلفة والجودة.',
  'SEO Specialist': 'أخصائي تحسين محركات البحث',
  'Improves organic search visibility by understanding intent, shaping content and earning authority, then measuring it honestly.':
    'يحسّن الظهور في نتائج البحث المجانية بفهم نية الباحث وتشكيل المحتوى وكسب الثقة، ثم يقيس ذلك بصدق.',
  'Content Marketing Specialist': 'أخصائي تسويق بالمحتوى',
  'Produces the written, visual and video content that builds audience trust and moves people toward a decision.':
    'يصنع المحتوى المكتوب والمرئي والفيديو الذي يبني ثقة الجمهور ويدفع الناس نحو قرار.',
  'Social Media Manager': 'مدير التواصل الاجتماعي',
  'Builds and manages an organic social presence, turning platform behaviour and community response into content that builds a following.':
    'يبني حضوراً عضوياً على منصات التواصل ويديره، ويحوّل سلوك المنصة واستجابة المجتمع إلى محتوى يبني جمهوراً.',
  'Brand Manager': 'مدير علامة تجارية',
  'Owns a brand’s positioning, identity and market presence, keeping it coherent from the brief through to every customer touchpoint.':
    'يتولّى مكانة العلامة وهوية حضورها في السوق، ويحافظ على اتساقها من الموجز الأول إلى كل نقطة تواصل مع العميل.',

  'Business Analyst': 'محلّل أعمال',
  'Bridges business and delivery by turning messy requirements into analysed, testable processes and clear recommendations.':
    'يجسر بين العمل والتنفيذ بتحويل المتطلبات غير المرتّبة إلى عمليات محلّلة قابلة للاختبار وتوصيات واضحة.',
  'Management Consultant': 'مستشار إداري',
  'Diagnoses hard organisational problems, tests hypotheses against evidence, and works alongside clients to implement change.':
    'يشخّص مشكلات المؤسسة الصعبة، ويختبر الفرضيات بالأدلة، ويعمل مع العملاء لتنفيذ التغيير.',
  'Operations Manager': 'مدير عمليات',
  'Runs the day-to-day engine of a business — process, capacity, cost and service levels — and improves them systematically.':
    'يدير العمل اليومي للشركة: العمليات والسعة والتكلفة ومستويات الخدمة، ويحسّنها بانتظام.',
  'Project Manager': 'مدير مشاريع',
  'Delivers a defined scope of work on time and to budget, coordinating the people, dependencies and decisions it needs.':
    'يسلّم نطاق عمل محدداً في وقته وداخل ميزانيته، وينسّق الأشخاص والاعتماديات والقرارات التي يحتاجها.',
  'Business Development Manager': 'مدير تطوير أعمال',
  'Identifies and pursues new commercial opportunities, from partnership and market development through to commercial agreements.':
    'يحدّد الفرص التجارية الجديدة ويسعى إليها، من الشراكات وتطوير السوق إلى الاتفاقات التجارية.',
  'Entrepreneur / Founder': 'رائد أعمال / مؤسس',
  'Identifies opportunities, builds a business around them and carries the commercial, operational and personal risk of doing so.':
    'يحدّد الفرص ويبني عملاً حولها، ويتحمّل المخاطرة التجارية والتشغيلية والشخصية المترتبة على ذلك.',
  'Risk Management Analyst': 'محلّل إدارة مخاطر',
  'Identifies and quantifies the risks an organisation carries, and works with teams to reduce them before they bite.':
    'يحدّد المخاطر التي تحملها المؤسسة ويقيسها، ويعمل مع الفرق على تقليلها قبل أن تتحقق.',

  'Supply Chain Manager': 'مدير سلسلة توريد',
  'Plans and runs the flow of materials and finished goods, balancing availability, cost, inventory and supplier performance.':
    'يخطّط لتدفّق المواد والمنتجات الجاهزة ويديره، ويوازن بين التوفّر والتكلفة والمخزون وأداء المورّدين.',
  'Inventory Planner': 'مخطّط مخزون',
  'Keeps stock levels right by forecasting demand, setting replenishment parameters and absorbing supply shocks.':
    'يحافظ على مستويات المخزون الصحيحة بالتنبؤ بالطلب وضبط معايير إعادة الطلب واستيعاب تقلّبات التوريد.',
  'Procurement Specialist': 'أخصائي مشتريات',
  'Sources goods and services at the best total cost, manages supplier performance and keeps the organisation compliant in buying.':
    'يوفّر السلع والخدمات بأفضل تكلفة إجمالية، ويدير أداء المورّدين، ويحافظ على امتثال المؤسسة في الشراء.',
  'Logistics Coordinator': 'منسّق لوجستيات',
  'Keeps goods and orders moving on time by coordinating carriers, warehouses, documentation and delivery performance.':
    'يحافظ على حركة البضائع والطلبات في وقتها بتنسيق شركات النقل والمخازن والمستندات وأداء التسليم.',

  'Financial Analyst': 'محلّل مالي',
  'Turns financial data into forward-looking analysis — budgets, forecasts and models that tell leaders what happens next.':
    'يحوّل البيانات المالية إلى تحليل استشرافي: ميزانيات وتوقعات ونماذج تخبر القيادة بما سيحدث بعد ذلك.',
  'Accountant': 'محاسب',
  'Records, reconciles and reports on financial transactions so the organisation can trust its numbers and meet its obligations.':
    'يسجّل المعاملات المالية ويطابقها ويقدّم تقارير عنها، حتى تثق المؤسسة بأرقامها وتفي بالتزاماتها.',
  'Financial Planner': 'مخطّط مالي',
  'Helps individuals and organisations plan for financial goals — investments, retirement, tax and protection — with clear, honest advice.':
    'يساعد الأفراد والمؤسسات على التخطيط لأهدافهم المالية: الاستثمار والتقاعد والضرائب والحماية، بمشورة واضحة وصادقة.',
  'Investment Analyst': 'محلّل استثمار',
  'Researches companies, markets and instruments to produce recommendations that other people can act on.':
    'يدرس الشركات والأسواق والأدوات المالية ليقدّم توصيات يمكن للآخرين التصرّف بناءً عليها.',
  'Tax Advisor': 'مستشار ضريبي',
  'Advises individuals and businesses on tax position, planning and compliance, keeping advice defensible and current.':
    'ينصح الأفراد والشركات في مركزهم الضريبي والتخطيط والامتثال، ويحافظ على أن تكون مشورته موثّقة وحديثة.',
  'Treasury Analyst': 'محلّل خزينة',
  'Manages cash, funding and banking relationships so the organisation always has the liquidity it needs, at the right cost.':
    'يدير النقد والتمويل والعلاقات المصرفية، حتى تحصل المؤسسة دائماً على السيولة التي تحتاجها بالتكلفة المناسبة.',
  'Bookkeeper': 'مسك دفاتر',
  'Records the day-to-day financial transactions of a business and keeps the books ready for reporting and tax.':
    'يسجّل المعاملات المالية اليومية للشركة ويحفظ الدفاتر جاهزة للتقارير والضرائب.',
  'Audit Assistant': 'مساعد تدقيق',
  'Supports audit engagements with testing, evidence gathering and working papers that hold up to review.':
    'يدعم مهام التدقيق بالفحص وجمع الأدلة وأوراق العمل التي تصمد أمام المراجعة.',

  'Sales Representative': 'مندوب مبيعات',
  'Builds the customer relationships that produce revenue, from prospecting and qualifying through to closing and account growth.':
    'يبني علاقات العملاء التي تنتج إيرادات، من البحث عن العملاء وتقييم جدواهم إلى إتمام البيع وتنمية الحساب.',
  'Account Executive': 'مسؤول حسابات',
  'Owns a portfolio of customers and prospects end to end, growing revenue through new business and account expansion.':
    'يتولّى محفظة من العملاء والعملاء المحتملين من طرف إلى طرف، وينمّي الإيرادات بأعمال جديدة وتوسيع الحسابات.',
  'Sales Operations Analyst': 'محلّل عمليات مبيعات',
  'Makes the revenue engine measurable and efficient — the data, tooling, process and reporting that sales teams run on.':
    'يجعل محرّك الإيرادات قابلاً للقياس وفعّالاً: البيانات والأدوات والعمليات والتقارير التي تعمل بها فرق المبيعات.',
  'Customer Success Manager': 'مدير نجاح العملاء',
  'Keeps customers achieving the outcomes they bought, which is what makes them stay and expand.':
    'يحافظ على تحقيق العملاء للنتائج التي دفعوا مقابلها، وهذا ما يجعلهم يبقون ويوسّعون.',

  'Recruiter / Talent Acquisition Specialist': 'مسؤول توظيف / استقطاب مواهب',
  'Finds and secures the people an organisation needs, from defining the right profile to closing the offer and onboarding the hire.':
    'يجد الأشخاص الذين تحتاجهم المؤسسة ويضمن انضمامهم، من تحديد الملف المناسب إلى إتمام العرض وإدخال الموظف الجديد.',
  'Talent Acquisition Specialist': 'أخصائي استقطاب مواهب',
  'Owns the hiring pipeline design and the candidate journey, making sure the process finds the right people and treats them well.':
    'يتولّى تصميم مسار التوظيف ورحلة المرشّح، ويضمن أن تجد العملية الأشخاص المناسبين وأن تعاملهم جيداً.',
  'HR Specialist': 'أخصائي موارد بشرية',
  'Runs the day-to-day people operations — policies, records, employee relations and the practical support that keeps people working well.':
    'يدير العمل اليومي للموارد البشرية: السياسات والسجلات وعلاقات الموظفين والدعم العملي الذي يجعل العمل يسير جيداً.',
  'HR Business Partner': 'شريك موارد بشرية للأعمال',
  'Partners with a business unit as a strategic people adviser, shaping workforce plans, performance and culture alongside the leaders.':
    'يعمل شريكاً لوحدة أعمال مستشاراً استراتيجياً في شؤون الأفراد، ويشارك القادة في تشكيل خطط القوى العاملة والأداء والثقافة.',
  'Learning & Development Specialist': 'أخصائي تعلّم وتطوير',
  'Designs and delivers learning that changes behaviour — needs analysis, programme design, facilitation and measuring transfer.':
    'يصمّم تعلّماً يغيّر السلوك وينفّذه: تحليل الاحتياجات وتصميم البرامج وتيسيرها وقياس أثر التعلّم في العمل.',
  'Compensation & Benefits Analyst': 'محلّل تعويضات ومزايا',
  'Designs and administers pay and benefits so the organisation can attract, retain and treat people fairly and within budget.':
    'يصمّم الرواتب والمزايا ويديرها، حتى تجذب المؤسسة الناس وتحتفظ بهم وتنصفهم داخل ميزانيتها.',
  'People Operations Specialist': 'أخصائي عمليات الأفراد',
  'Makes the people systems work — payroll, contracts, systems, reporting and the operational backbone of the employee experience.':
    'يشغّل أنظمة الأفراد: الرواتب والعقود والأنظمة والتقارير، وهو العمود التشغيلي لتجربة الموظف.',
  'HR Analyst': 'محلّل موارد بشرية',
  'Turns people data into decisions about headcount, performance, engagement and where the organisation needs to change.':
    'يحوّل بيانات الأفراد إلى قرارات عن أعداد الموظفين والأداء والاندماج وأين تحتاج المؤسسة إلى التغيير.',

  'Registered Nurse': 'ممرض مسجّل',
  'Delivers direct clinical care, assesses patients and coordinates their treatment alongside the wider care team.':
    'يقدّم الرعاية السريرية المباشرة، ويقيّم المرضى، وينسّق علاجهم مع فريق الرعاية الأوسع.',
  'Medical Assistant': 'مساعد طبي',
  'Supports clinical teams day to day by preparing patients, keeping records accurate and keeping the practice running smoothly.':
    'يدعم الفرق السريرية يومياً بتهيئة المرضى والحفاظ على دقة السجلات وسير العيادة بسلاسة.',
  'Healthcare Administrator': 'إداري رعاية صحية',
  'Keeps a healthcare service running well — scheduling, records, compliance, quality and the operational detail behind care.':
    'يحافظ على سير خدمة الرعاية الصحية جيداً: الجدولة والسجلات والامتثال والجودة والتفاصيل التشغيلية وراء الرعاية.',
  'Pharmacy Technician': 'فني صيدلة',
  'Supports the dispensing and supply side of pharmacy work, handling prescriptions, stock and patient interaction accurately.':
    'يدعم جانب الصرف والتوريد في عمل الصيدلية، ويتعامل بدقة مع الوصفات والمخزون وتفاعل المرضى.',
  'Public Health Analyst': 'محلّل صحة عامة',
  'Studies population health data to find the patterns behind outcomes and design interventions that actually improve them.':
    'يدرس بيانات صحة السكان ليكشف الأنماط وراء النتائج، ويصمّم تدخّلات تحسّنها فعلاً.',

  'Teacher': 'معلّم',
  'Teaches a curriculum to learners, plans lessons, assesses progress and creates the conditions in which people can succeed.':
    'يدرّس منهجاً للمتعلّمين، ويخطّط الدروس، ويقيّم التقدم، ويهيّئ الظروف التي يستطيع فيها الناس النجاح.',
  'Secondary School Teacher': 'معلّم مرحلة ثانوية',
  'Teaches a specialist subject to students aged 11-18, preparing them for examinations and for life beyond school.':
    'يدرّس مادة تخصصية لطلاب بين 11 و18 عاماً، ويجهّزهم للامتحانات وللحياة بعد المدرسة.',
  'Special Education Teacher': 'معلّم تربية خاصة',
  'Teaches and supports learners with additional needs, adapting provision so that every learner can access the curriculum.':
    'يدرّس المتعلّمين من ذوي الاحتياجات الإضافية ويدعمهم، ويكيّف التدريس حتى يصل كل متعلّم إلى المنهج.',
  'Curriculum Designer': 'مصمم مناهج',
  'Designs coherent learning journeys that sequence knowledge and skills deliberately across a course or programme.':
    'يصمّم رحلات تعلّم مترابطة ترتّب المعرفة والمهارات بوعي عبر مقرر أو برنامج.',
  'Training Specialist': 'أخصائي تدريب',
  'Delivers practical training that helps people do their jobs better, whether in a classroom, on the floor or online.':
    'يقدّم تدريباً عملياً يساعد الناس على أداء عملهم بشكل أفضل، في قاعة أو في موقع العمل أو عبر الإنترنت.',

  'Legal Assistant': 'مساعد قانوني',
  'Supports legal teams with document preparation, research and case administration so the team can focus on the law.':
    'يدعم الفرق القانونية بإعداد المستندات والبحث وإدارة القضايا، حتى يتفرّغ الفريق للعمل القانوني.',
  'Paralegal': 'مساعد قانوني مؤهل',
  'Qualified legal support who runs case work, legal research and matter management under the supervision of a lawyer.':
    'مساند قانوني مؤهل يتولّى أعمال القضايا والبحث القانوني وإدارة الملفات تحت إشراف محامٍ.',
  'Contract & Commercial Manager': 'مدير عقود وأعمال تجارية',
  'Drafts, negotiates and manages commercial contracts so the business can commit safely and get paid on time.':
    'يصوغ العقود التجارية ويتفاوض عليها ويديرها، حتى تلتزم الشركة بأمان وتحصل على مستحقاتها في وقتها.',
  'Compliance Analyst': 'محلّل امتثال',
  'Makes sure the organisation complies with the rules that apply to it, and builds controls that keep compliance from depending on memory.':
    'يضمن التزام المؤسسة بالقواعد التي تنطبق عليها، ويبني ضوابط تجعل الامتثال لا يعتمد على الذاكرة.',

  'Mechanical Engineer': 'مهندس ميكانيكا',
  'Designs and develops mechanical systems and products, from concept and calculation through to manufacture and test.':
    'يصمّم الأنظمة والمنتجات الميكانيكية ويطوّرها، من الفكرة والحسابات إلى التصنيع والاختبار.',
  'Civil Engineer': 'مهندس مدني',
  'Designs and delivers the physical infrastructure — structures, transport, water and drainage — that communities rely on.':
    'يصمّم البنية التحتية المادية وينفّذها: المنشآت والنقل والمياه والصرف، وهي ما تعتمد عليه المجتمعات.',
  'Electrical Engineer': 'مهندس كهرباء',
  'Designs and delivers electrical systems — power, control, instrumentation and electronics — safely and reliably.':
    'يصمّم الأنظمة الكهربائية وينفّذها: الطاقة والتحكّم وأجهزة القياس والإلكترونيات، بأمان وموثوقية.',
  'Manufacturing & Process Engineer': 'مهندس تصنيع وعمليات',
  'Improves how things are made — designing the process, the tooling and the line that produces them reliably and at the right cost.':
    'يحسّن طريقة تصنيع الأشياء: يصمّم العملية والأدوات وخط الإنتاج الذي يصنعها بموثوقية وبتكلفة مناسبة.',
  'Quality Engineer': 'مهندس جودة',
  'Protects product and process quality by defining requirements, testing rigorously and making sure problems never reach the customer.':
    'يحمي جودة المنتج والعملية بتحديد المتطلبات والاختبار الدقيق وضمان ألا تصل المشكلات إلى العميل.',
  'Architect': 'معماري',
  'Designs buildings and spaces, turning requirements and constraints into places that work for the people who use them.':
    'يصمّم المباني والمساحات، ويحوّل المتطلبات والقيود إلى أماكن تخدم من يستخدمونها.',

  'Cybersecurity Analyst': 'محلّل أمن سيبراني',
  'Protects enterprise networks, cloud infrastructure, and data assets by monitoring threats, analyzing vulnerabilities, and mitigating security incidents.':
    'يحمي شبكات المؤسسة وبنيتها السحابية وأصول بياناتها بمراقبة التهديدات وتحليل الثغرات واحتواء الحوادث الأمنية.',
  'Security Engineer': 'مهندس أمن',
  'Designs and builds the security controls that protect products and platforms, from threat modelling through to secure implementation and detection.':
    'يصمّم الضوابط الأمنية التي تحمي المنتجات والمنصات ويبنيها، من نمذجة التهديدات إلى التنفيذ الآمن والكشف.',
  'Security & Risk Consultant': 'مستشار أمن ومخاطر',
  'Assesses client or organisational security maturity, runs assurance reviews, and translates findings into prioritised remediation plans.':
    'يقيّم نضج الأمن لدى العميل أو المؤسسة، ويجري مراجعات ضمان، ويترجم النتائج إلى خطط معالجة مرتّبة بالأولوية.',

  // --- Software Engineer, below the fold ---------------------------------
  'Data structure and algorithm selection for a given problem':
    'اختيار بنية البيانات والخوارزمية المناسبة لمشكلة معينة',
  'Debugging a failing test and isolating the root cause':
    'تشخيص اختبار فاشل وعزل السبب الجذري',
  'Version control branching strategy and code review practice':
    'استراتيجية الفروع في إدارة الإصدارات وممارسة مراجعة الكود',
  'Describing a shipped feature end to end, including what went wrong':
    'وصف ميزة أُطلقت من طرف إلى طرف، بما في ذلك ما لم يسِر كما ينبغي',
  'Complete a structured programming course and build two small projects':
    'أكمل دورة برمجة منظمة وابنِ مشروعين صغيرين',
  'Contribute to an open-source project and get a change merged':
    'ساهم في مشروع مفتوح المصدر واحصل على دمج تعديل لك',
  'Own a feature area and write the tests that guard it':
    'تولَّ منطقة ميزة واكتب الاختبارات التي تحميها',
  'Improve the developer workflow for the whole team':
    'حسّن سير عمل المطوّرين للفريق كله',
  'Lead technical design across multiple squads':
    'قُد التصميم التقني عبر عدة فرق',
  'Build the engineering career ladder and hiring standards':
    'ابنِ سلّم المسار الوظيفي الهندسي ومعايير التوظيف',

  // --- Business Analyst, below the fold ----------------------------------
  'Elicit and clarify requirements from stakeholders across the business':
    'يستخرج المتطلبات من فرق العمل في أنحاء الشركة ويوضّحها',
  'Map current and future process flows, documenting pain points and gaps':
    'يرسم خرائط العمليات الحالية والمستقبلية ويوثّق نقاط الألم والفجوات',
  'Analyse data and options to recommend a course of action with a cost':
    'يحلّل البيانات والخيارات ليوصي بمسار عمل مع تكلفته',
  'Write functional specifications, user stories and acceptance criteria':
    'يكتب المواصفات الوظيفية وقصص المستخدم ومعايير القبول',
  'Validate delivered work against the agreed requirements and definitions':
    'يتحقق من العمل المُسلَّم مقابل المتطلبات والتعريفات المتفق عليها',
  'Resolving a requirement that two stakeholders want differently':
    'حلّ متطلب يريده طرفان بشكل مختلف',
  'Prioritising when everything is labelled business critical':
    'ترتيب الأولويات حين يُوصف كل شيء بأنه حرج للعمل',
  'Testing your understanding of a process you were dropped into':
    'اختبار فهمك لعملية دخلت فيها دون معرفة سابقة',
  'Writing an acceptance criterion that removes ambiguity':
    'كتابة معيار قبول يزيل الغموض',
  'Document and improve a real process you work in':
    'وثّق عملية حقيقية تعمل داخلها وحسّنها',
  'Build a case study mapping a process from problem to outcome':
    'ابنِ دراسة حالة ترسم عملية من المشكلة إلى النتيجة',
  'Own requirements for a workstream end to end':
    'تولَّ متطلبات مسار عمل من طرف إلى طرف',
  'Introduce or improve the analysis practice on your team':
    'أدخل ممارسة التحليل في فريقك أو حسّنها',
  'Lead a portfolio of business change initiatives':
    'قُد مجموعة مبادرات لتغيير العمل',
  'Set the analysis standards across the organisation':
    'ضع معايير التحليل على مستوى المؤسسة',

  // --- Graphic Designer, below the fold ----------------------------------
  'Develop visual concepts from a brief and present options to clients or stakeholders':
    'يطوّر أفكاراً بصرية من موجز الطلب ويعرض خيارات على العملاء أو فرق العمل',
  'Prepare production-ready artwork for print, packaging, signage and large format':
    'يجهّز تصاميم جاهزة للإنتاج للطباعة والتغليف واللوحات والمقاسات الكبيرة',
  'Apply brand systems consistently across a range of formats and channels':
    'يطبّق أنظمة العلامة باتساق على مختلف الصيغ والقنوات',
  'Prepare files for print and manage colour, resolution and prepress requirements':
    'يجهّز الملفات للطباعة ويدير الألوان والدقة ومتطلبات ما قبل الطباعة',
  'Incorporate feedback and iterate without losing the original intent':
    'يستوعب الملاحظات ويعدّل دون أن يفقد الفكرة الأصلية',
  'Walking through a piece of your work and the constraints behind it':
    'شرح عمل من أعمالك والقيود التي كانت وراءه',
  'Choosing type for a difficult format such as a poster or a book cover':
    'اختيار الخط لمقاس صعب مثل ملصق أو غلاف كتاب',
  'Handling a brief you disagree with':
    'التعامل مع موجز طلب لا توافق عليه',
  'Preparing a file for print and what you check before sending it':
    'تجهيز ملف للطباعة وما تراجعه قبل إرساله',
  'Design three briefs per week and build a portfolio from them':
    'صمّم ثلاثة موجزات أسبوعياً وابنِ منها ملف أعمال',
  'Learn one production tool deeply rather than five shallowly':
    'تعلّم أداة إنتاج واحدة بعمق بدلاً من خمس بشكل سطحي',
  'Own visual identity for a client or product line':
    'تولَّ الهوية البصرية لعميل أو خط منتجات',
  'Build templates that speed up production without flattening the work':
    'ابنِ قوالب تسرّع الإنتاج دون أن تُسطّح العمل',
  'Set art direction across campaigns and channels':
    'ضع الإدارة الفنية للحملات والقنوات',
  'Lead a creative team and its client relationships':
    'قُد فريقاً إبداعياً وعلاقاته مع العملاء',

  // --- Technology and data, below the fold ------------------------------
  'Virtual DOM and React reconciliation lifecycle':
    'Virtual DOM ودورة حياة المطابقة في React',
  'JavaScript event loop, closures, and asynchronous concurrency':
    'حلقة الأحداث في JavaScript والإغلاقات والتزامن غير المتزامن',
  'Browser rendering path and Core Web Vitals optimization':
    'مسار عرض الصفحة في المتصفح وتحسين Core Web Vitals',
  'Component state architecture and performance memoization':
    'بنية حالة المكوّنات وحفظ النتائج مؤقتاً لتحسين الأداء',
  'STAR behavioral stories on resolving cross-functional trade-offs':
    'قصص سلوكية بأسلوب STAR عن حل مقايضات بين فرق متعددة',
  'Ship small client-side features end to end, from data fetch to rendered UI':
    'أطلق ميزات صغيرة في الواجهة من طرف إلى طرف، من جلب البيانات إلى عرضها',
  'Build a personal project and publish it with a live URL':
    'ابنِ مشروعاً شخصياً وانشره على رابط يعمل',
  'Own a product area end to end and mentor junior engineers':
    'تولَّ منطقة منتج من طرف إلى طرف ووجّه المهندسين الجدد',
  'Lead accessibility and performance standards for a codebase':
    'قُد معايير الوصول والأداء لقاعدة كود',
  'Define the frontend platform strategy across multiple teams':
    'حدّد استراتيجية منصة الواجهة الأمامية عبر عدة فرق',
  'Grow engineers through coaching and technical review leadership':
    'طوّر المهندسين بالتدريب وقيادة المراجعة التقنية',
  'Relational vs NoSQL schema design trade-offs and indexing':
    'المقايضة بين تصميم قواعد البيانات العلائقية وNoSQL والفهرسة',
  'Authentication architectures (JWT, OAuth2, Session cookies)':
    'بنى المصادقة (JWT وOAuth2 وكوكيز الجلسة)',
  'Horizontal scalability, load balancers, and cache invalidation strategies':
    'التوسّع الأفقي وموازنات الحمل واستراتيجيات إبطال الذاكرة المؤقتة',
  'REST vs GraphQL vs gRPC comparison and use-case analysis':
    'مقارنة REST وGraphQL وgRPC وتحليل حالات الاستخدام',
  'Build a small CRUD application with a real database behind it':
    'ابنِ تطبيق CRUD صغيراً بقاعدة بيانات حقيقية خلفه',
  'Deploy it to a free-tier host and document the API':
    'انشره على استضافة مجانية ووثّق واجهة البرمجة',
  'Own a complete user journey across frontend and backend':
    'تولَّ رحلة مستخدم كاملة عبر الواجهة والخلفية',
  'Introduce testing and monitoring into an existing service':
    'أدخل الاختبار والمراقبة في خدمة قائمة',
  'Design the multi-service architecture for a new product line':
    'صمّم بنية متعددة الخدمات لخط منتجات جديد',
  'Lead incident reviews and reliability standards across teams':
    'قُد مراجعات الحوادث ومعايير الموثوقية عبر الفرق',
  'Mobile memory management and performance profiling':
    'إدارة الذاكرة في الجوال وقياس الأداء',
  'Offline-first data design and conflict resolution':
    'تصميم بيانات يعمل دون اتصال أولاً وحل التعارضات',
  'App store review rejection reasons and how to avoid them':
    'أسباب رفض متاجر التطبيقات وكيف تتجنبها',
  'Designing an accessible mobile interface':
    'تصميم واجهة جوال متاحة للجميع',
  'Ship one small app to a store and iterate on its reviews':
    'أطلق تطبيقاً صغيراً على متجر وطوّره بناءً على تقييماته',
  'Rebuild a feature of an app you use and publish it':
    'أعد بناء ميزة من تطبيق تستخدمه وانشرها',
  'Own a mobile surface across both platforms':
    'تولَّ واجهة جوال على المنصتين',
  'Reduce crash and startup metrics for the whole app':
    'قلّل الأعطال وزمن البدء في التطبيق كله',
  'Define the shared mobile platform and release process':
    'حدّد منصة الجوال المشتركة وعملية الإصدار',
  'Lead mobile architecture across multiple product teams':
    'قُد معمارية الجوال عبر عدة فرق منتج',
  'Designing test cases for an untestable, ambiguous requirement':
    'تصميم حالات اختبار لمتطلب غامض يصعب اختباره',
  'Deciding what to automate and what to leave to exploratory testing':
    'تحديد ما يُؤتمت وما يُترك للاختبار الاستكشافي',
  'Explaining a flaky test and how you stabilised it':
    'شرح اختبار غير مستقر وكيف ثبّتته',
  'Differentiating severity from priority in defect triage':
    'التمييز بين الخطورة والأولوية في فرز العيوب',
  'Write manual test cases for a real product and log real bugs':
    'اكتب حالات اختبار يدوية لمنتج حقيقي وسجّل عيوباً حقيقية',
  'Automate a small suite and show the coverage gain':
    'أتمت مجموعة صغيرة وأظهر ما أضافته للتغطية',
  'Own automated regression for a whole product area':
    'تولَّ اختبارات الانحدار الآلية لمنطقة منتج كاملة',
  'Introduce quality gates into the release pipeline':
    'أدخل بوابات الجودة في خط الإصدار',
  'Define the organisation-wide quality strategy':
    'حدّد استراتيجية الجودة على مستوى المؤسسة',
  'Build and lead a quality engineering team':
    'ابنِ فريق هندسة جودة وقُده',
  'Defining an SLO for a service with no historical data':
    'تحديد هدف مستوى خدمة لخدمة بلا بيانات تاريخية',
  'Walking through a real incident, what you saw and what you changed':
    'شرح حادث حقيقي: ما رأيته وما غيّرته',
  'Eliminating a source of toil without hiding necessary work':
    'إزالة مصدر للعمل اليدوي المتكرر دون إخفاء عمل ضروري',
  'Capacity planning ahead of a known demand event':
    'تخطيط السعة قبل حدث طلب معروف',
  'Run infrastructure in production and carry the pager for a small service':
    'شغّل بنية تحتية في الإنتاج واحمل نوبة الاستدعاء لخدمة صغيرة',
  'Automate one recurring manual operation end to end':
    'أتمت عملية يدوية متكررة من طرف إلى طرف',
  'Own reliability for a service with real customer traffic':
    'تولَّ موثوقية خدمة عليها حركة عملاء حقيقية',
  'Lead incident response for a critical service':
    'قُد الاستجابة للحوادث في خدمة حرجة',
  'Define reliability standards across the company':
    'حدّد معايير الموثوقية على مستوى الشركة',
  'Build and lead the reliability engineering function':
    'ابنِ وظيفة هندسة الموثوقية وقُدها',
  'Bias-variance tradeoff, regularization, and gradient descent mechanics':
    'المقايضة بين الانحياز والتباين والتنظيم وآلية الانحدار التدريجي',
  'Attention mechanism, Transformer architecture, and tokenization':
    'آلية الانتباه ومعمارية Transformer والتقطيع إلى رموز',
  'Evaluating generative outputs: hallucination mitigation and retrieval metrics':
    'تقييم المخرجات التوليدية: تقليل الهلوسة ومقاييس الاسترجاع',
  'Serving ML models at scale with low latency and batching':
    'تقديم نماذج التعلّم الآلي على نطاق واسع بزمن استجابة منخفض ودُفعات',
  'Build a complete Kaggle-style project with proper validation':
    'ابنِ مشروعاً كاملاً على نمط Kaggle مع تحقق سليم',
  'Ship a small model behind an API others can call':
    'أطلق نموذجاً صغيراً خلف واجهة برمجة يمكن للآخرين استدعاؤها',
  'Own a model in production including its evaluation pipeline':
    'تولَّ نموذجاً في الإنتاج بما فيه خط تقييمه',
  'Improve inference cost and latency for a live system':
    'حسّن تكلفة الاستدلال وزمنه في نظام يعمل',
  'Define the model and platform strategy for the organisation':
    'حدّد استراتيجية النماذج والمنصة للمؤسسة',
  'Build the applied research team and its evaluation standards':
    'ابنِ فريق البحث التطبيقي ومعايير تقييمه',
  'Immutable infrastructure and state management in Terraform':
    'البنية التحتية غير القابلة للتغيير وإدارة الحالة في Terraform',
  'Container lifecycle, pod scheduling, and ingress in Kubernetes':
    'دورة حياة الحاويات وجدولة الحزم والدخول في Kubernetes',
  'Incident management post-mortems and site reliability engineering principles':
    'تحليلات ما بعد الحوادث ومبادئ هندسة الموثوقية',
  'Designing zero-trust network topologies and automated secret rotation':
    'تصميم شبكات بثقة معدومة وتدوير آلي للأسرار',
  'Deploy a real application with a scripted, repeatable pipeline':
    'انشر تطبيقاً حقيقياً بخط إصدار مكتوب وقابل للتكرار',
  'Automate an entire environment from a single command':
    'أتمت بيئة كاملة بأمر واحد',
  'Own infrastructure for a service with production traffic':
    'تولَّ البنية التحتية لخدمة عليها حركة إنتاج',
  'Build a self-service deployment path for developers':
    'ابنِ مسار نشر جاهزاً يستخدمه المطوّرون بنفسهم',
  'Define the cloud platform strategy across teams':
    'حدّد استراتيجية المنصة السحابية عبر الفرق',
  'Lead multi-region reliability and cost governance':
    'قُد الموثوقية في مناطق متعددة وضبط التكاليف',
  'Designing an experiment with a difficult metric or a small sample':
    'تصميم تجربة بمقياس صعب أو بعينة صغيرة',
  'Explaining when a correlation is not causal':
    'شرح متى لا يعني الارتباط سببية',
  'Validating a model without leaking future information':
    'التحقق من نموذج دون تسريب معلومات مستقبلية',
  'Communicating a null or negative result to a business audience':
    'عرض نتيجة سلبية أو بلا أثر لجمهور من غير المتخصصين',
  'Complete a statistics-for-applied-work course and reproduce one published study':
    'أكمل دورة إحصاء للعمل التطبيقي وأعد إنتاج دراسة منشورة',
  'Publish two analyses or modelling projects with rigorous write-ups':
    'انشر تحليلين أو مشروعي نمذجة بتقارير دقيقة',
  'Own an analytical question that influences a business decision':
    'تولَّ سؤالاً تحليلياً يؤثر في قرار عمل',
  'Build the data pipeline your models depend on':
    'ابنِ خط البيانات الذي تعتمد عليه نماذجك',
  'Define the data science roadmap and review standards':
    'حدّد خارطة طريق علوم البيانات ومعايير المراجعة',
  'Lead a team of scientists and set research direction':
    'قُد فريقاً من العلماء وحدّد اتجاه البحث',
  'Modelling a slowly changing dimension correctly':
    'نمذجة البُعد بطيء التغيّر بشكل صحيح',
  'Designing tests that catch meaningful data problems, not noise':
    'تصميم اختبارات تكشف مشكلات البيانات الحقيقية لا الضجيج',
  'Resolving a disagreement about metric definitions between teams':
    'حلّ خلاف بين الفرق حول تعريفات المقاييس',
  'Tracing a wrong number in a report back to its source':
    'تتبّع رقم خاطئ في تقرير حتى مصدره',
  'Build a dbt project on a public dataset with documented metrics':
    'ابنِ مشروع dbt على مجموعة بيانات عامة بمقاييس موثّقة',
  'Take ownership of one team metric definition':
    'تولَّ تعريف مقياس واحد للفريق',
  'Own the modelled layer for a business domain':
    'تولَّ طبقة النمذجة لمجال عمل',
  'Introduce testing and documentation standards':
    'أدخل معايير الاختبار والتوثيق',
  'Define the company-wide data architecture and metric governance':
    'حدّد معمارية البيانات على مستوى الشركة وحوكمة المقاييس',
  'Lead the analytics engineering function and hiring':
    'قُد وظيفة هندسة التحليلات والتوظيف فيها',
  'Designing a scorecard for a business with no existing metric definitions':
    'تصميم بطاقة أداء لعمل بلا تعريفات مقاييس قائمة',
  'Explaining a variance between two reconciled sources':
    'شرح فرق بين مصدرين مطابَقين',
  'Choosing between a table, a line chart and a KPI tile':
    'الاختيار بين جدول ورسم خطي وبطاقة مؤشر',
  'Handling a stakeholder who wants a number the data does not support':
    'التعامل مع مسؤول يطلب رقماً لا تدعمه البيانات',
  'Build one dashboard for a real organisation or a public dataset':
    'ابنِ لوحة معلومات لمؤسسة حقيقية أو مجموعة بيانات عامة',
  'Document every metric you use and why it is correct':
    'وثّق كل مقياس تستخدمه وسبب صحته',
  'Own the reporting for a business area':
    'تولَّ التقارير لمنطقة عمل',
  'Build the semantic model that the dashboards sit on':
    'ابنِ النموذج الدلالي الذي تقوم عليه لوحات المعلومات',
  'Define the reporting and insight strategy across the company':
    'حدّد استراتيجية التقارير والرؤى على مستوى الشركة',
  'Lead the BI team and the data governance model':
    'قُد فريق ذكاء الأعمال ونموذج حوكمة البيانات',
  // --- Design, below the fold -------------------------------------------
  'Conduct generative and evaluative user research to uncover pain points':
    'يجري بحثاً مع المستخدمين استكشافياً وتقييمياً لكشف نقاط الألم',
  'Design wireframes, high-fidelity prototypes, and design system components in Figma':
    'يصمّم مخططات أولية ونماذج عالية الدقة ومكوّنات نظام تصميم في Figma',
  'Collaborate with engineers to ensure pixel-perfect, accessible component delivery':
    'يعمل مع المهندسين لضمان تسليم مكوّنات دقيقة ومتاحة للجميع',
  'Design accessible interfaces compliant with WCAG 2.1 AA standards':
    'يصمّم واجهات متاحة للجميع مطابقة لمعايير WCAG 2.1 AA',
  'Create interactive motion prototypes explaining state transitions':
    'ينشئ نماذج حركة تفاعلية تشرح انتقالات الحالة',
  'Portfolio walkthrough: trade-offs, constraints, research iterations, and final outcomes':
    'عرض ملف الأعمال: المقايضات والقيود ودورات البحث والنتائج النهائية',
  'Design system governance: component tokens, versioning, and deprecation':
    'حوكمة نظام التصميم: رموز المكوّنات وإدارة الإصدارات وإيقاف الاستخدام',
  'Handling critical stakeholder feedback that contradicts user research data':
    'التعامل مع ملاحظات نقدية من العميل أو الإدارة تخالف بيانات بحث المستخدمين',
  'Accessibility best practices for color contrast, keyboard focus, and screen readers':
    'أفضل ممارسات الوصول: تباين الألوان وتركيز لوحة المفاتيح وقارئات الشاشة',
  'Redesign three real screens and document the reasoning':
    'أعد تصميم ثلاث شاشات حقيقية ووثّق أسبابك',
  'Run five moderated usability tests and write the findings':
    'أجرِ خمسة اختبارات استخدام بإشراف واكتب النتائج',
  'Own the end-to-end design of a product area':
    'تولَّ تصميم منطقة منتج من طرف إلى طرف',
  'Establish and govern a design system':
    'أنشئ نظام تصميم واحكمه',
  'Define the design vision and standards across products':
    'حدّد رؤية التصميم ومعاييره عبر المنتجات',
  'Build and lead the design team and its craft bar':
    'ابنِ فريق التصميم وقُده وارفع سقف جودته',
  'Frame product problems with research and turn them into design opportunities':
    'يحدّد مشكلات المنتج بالبحث ويحوّلها إلى فرص تصميم',
  'Design flows, wireframes and high-fidelity prototypes for new features':
    'يصمّم مسارات ومخططات أولية ونماذج عالية الدقة للميزات الجديدة',
  'Run usability testing and iterate on the design based on what you find':
    'يجري اختبارات استخدام ويعدّل التصميم بناءً على النتائج',
  'Work with engineers through implementation and review the shipped result':
    'يعمل مع المهندسين أثناء التنفيذ ويراجع ما أُطلق',
  'Maintain and evolve the design system as the product grows':
    'يحافظ على نظام التصميم ويطوّره مع نمو المنتج',
  'Walk through a product you designed end to end and the decisions you made':
    'اشرح منتجاً صمّمته من طرف إلى طرف والقرارات التي اتخذتها',
  'How you decide what to leave out of a design':
    'كيف تقرر ما تُسقطه من التصميم',
  'Researching a problem you are not allowed to change':
    'البحث في مشكلة لا يُسمح لك بتغييرها',
  'Shipping a design that engineering pushed back on':
    'إطلاق تصميم اعترض عليه فريق الهندسة',
  'Redesign a real product flow and document the research behind it':
    'أعد تصميم مسار منتج حقيقي ووثّق البحث وراءه',
  'Ship a small side project and write up the design decisions':
    'أطلق مشروعاً جانبياً صغيراً واكتب قرارات التصميم',
  'Own a product area from discovery to release':
    'تولَّ منطقة منتج من الاكتشاف إلى الإطلاق',
  'Build and maintain the design system for your area':
    'ابنِ نظام التصميم لمنطقتك وحافظ عليه',
  'Set the design language across the product portfolio':
    'ضع لغة التصميم لمحفظة المنتجات',
  'Lead the design team and raise the craft bar':
    'قُد فريق التصميم وارفع سقف الجودة',
  'Translate brand positioning into a distinctive visual and verbal identity':
    'يحوّل مكانة العلامة إلى هوية بصرية ولفظية مميّزة',
  'Design logos, type systems, colour, layout and imagery with genuine craft':
    'يصمّم الشعارات وأنظمة الخطوط والألوان والتنسيق والصور بإتقان حقيقي',
  'Write brand guidelines that teams can actually apply without you in the room':
    'يكتب أدلة علامة تستطيع الفرق تطبيقها دون وجودك',
  'Roll out and govern the identity across digital, print, packaging and environment':
    'ينشر الهوية ويحكمها عبر الرقمي والمطبوع والتغليف والبيئة',
  'Present identity work to clients and creative leadership with clear rationale':
    'يعرض عمل الهوية على العملاء والقيادة الإبداعية بأسباب واضحة',
  'Presenting an identity concept and defending the rationale':
    'عرض فكرة هوية والدفاع عن أسبابها',
  'Making a brand distinctive without making it unrecognisable':
    'جعل العلامة مميّزة دون أن تفقد هويتها',
  'Writing guidelines that survive your involvement':
    'كتابة أدلة تبقى صالحة بعد انتهاء دورك',
  'Responding to a client who wants a logo change':
    'الرد على عميل يريد تغيير الشعار',
  'Rebrand a local business as a spec project and document it':
    'أعد بناء علامة عمل محلي كمشروع تدريبي ووثّقه',
  'Study identity systems and recreate them precisely':
    'ادرس أنظمة الهوية وأعد إنتاجها بدقة',
  'Own identity projects from brief to rollout':
    'تولَّ مشاريع الهوية من الموجز إلى النشر',
  'Write and defend brand strategy with clients':
    'اكتب استراتيجية العلامة ودافع عنها مع العملاء',
  'Set creative direction for a brand portfolio':
    'ضع الاتجاه الإبداعي لمحفظة علامات',
  'Lead and mentor a brand studio team':
    'قُد فريق استوديو علامات ووجّهه',
  'Storyboard concepts and scripts for short-form and product video':
    'يرسم لوحات القصة ويطوّر الأفكار والنصوص لفيديوهات قصيرة وفيديوهات المنتج',
  'Animate 2D and 3D scenes with a strong sense of timing and easing':
    'يحرّك مشاهد ثنائية وثلاثية الأبعاد بحسّ قوي للتوقيت والتسارع',
  'Edit and composite footage, sound and graphics into a finished piece':
    'يحرّر ويدمج اللقطات والصوت والرسوم في عمل نهائي',
  'Deliver animation that matches a brand system and a technical specification':
    'يسلّم حركة تطابق نظام العلامة والمواصفات التقنية',
  'Work with engineers to build interactive or in-product motion':
    'يعمل مع المهندسين لبناء حركة تفاعلية أو داخل المنتج',
  'Explaining the timing and easing choices in a piece you made':
    'شرح اختيارات التوقيت والتسارع في عمل صنعته',
  'How you handle a voiceover that does not match the script':
    'كيف تتعامل مع تعليق صوتي لا يطابق النص',
  'Rendering and exporting for different platforms':
    'الإخراج النهائي والتصدير لمختلف المنصات',
  'Making motion accessible rather than decorative':
    'جعل الحركة متاحة للجميع لا مجرد زينة',
  'Recreate a well-known commercial frame by frame as a study':
    'أعد إنتاج إعلان معروف إطاراً بإطار كدراسة',
  'Publish a showreel of five pieces with sound design':
    'انشر شريط أعمال من خمسة أعمال بتصميم صوتي',
  'Own animation for a product or campaign':
    'تولَّ الحركة لمنتج أو حملة',
  'Build motion components that other designers reuse':
    'ابنِ مكوّنات حركة يعيد المصممون الآخرون استخدامها',
  'Define the motion language for a brand':
    'حدّد لغة الحركة لعلامة',
  'Lead a motion team and production pipeline':
    'قُد فريق حركة وخط إنتاج',
  // --- Business, below the fold -----------------------------------------
  'Structure ambiguous problems into testable hypotheses':
    'يرتّب المشكلات الغامضة في فرضيات قابلة للاختبار',
  'Gather and analyse primary data — interviews, data, benchmarks — quickly':
    'يجمع البيانات الأولية ويحلّلها بسرعة: مقابلات وبيانات ومقارنات مرجعية',
  'Synthesise findings into prioritised, quantified recommendations':
    'يجمع النتائج في توصيات مرتّبة بالأولوية ومحدّدة بالأرقام',
  'Build the client’s capability so the change sticks after you leave':
    'يبني قدرة العميل ليبقى التغيير بعد رحيلك',
  'Deliver executive presentations that make the decision obvious':
    'يقدّم عروضاً للإدارة تجعل القرار واضحاً',
  'A case with a messy prompt and an ambiguous answer':
    'حالة عمل بسؤال غير مرتّب وإجابة غامضة',
  'How you would structure a problem with no data':
    'كيف ترتّب مشكلة بلا بيانات',
  'Delivering a conclusion your client does not want to hear':
    'تقديم نتيجة لا يريد العميل سماعها',
  'Building credibility with a sceptical executive in ten minutes':
    'بناء الثقة مع مسؤول متشكّك في عشر دقائق',
  'Work in a consulting or corporate strategy team and support a live engagement':
    'اعمل في فريق استشارات أو استراتيجية مؤسسية وادعم مهمة قائمة',
  'Do a rigorous case study on a public company':
    'أعدّ دراسة حالة دقيقة لشركة مدرجة',
  'Own a workstream and present its findings':
    'تولَّ مسار عمل واعرض نتائجه',
  'Lead a small team on an engagement':
    'قُد فريقاً صغيراً في مهمة',
  'Own an engagement and the client relationship':
    'تولَّ المهمة وعلاقة العميل',
  'Develop the practice and win new work':
    'طوّر الممارسة واكسب أعمالاً جديدة',
  'Own service levels, throughput and cost for an operational area':
    'يتولّى مستويات الخدمة والإنتاجية والتكلفة لمنطقة تشغيلية',
  'Design and improve processes, removing duplication and waiting time':
    'يصمّم العمليات ويحسّنها بإزالة التكرار ووقت الانتظار',
  'Plan capacity against forecast demand and budget':
    'يخطّط السعة مقابل الطلب المتوقع والميزانية',
  'Lead and develop the operational team, including shift scheduling':
    'يقود الفريق التشغيلي ويطوّره، بما في ذلك جدولة الورديات',
  'Report on performance and lead continuous improvement in the area':
    'يقدّم تقارير الأداء ويقود التحسين المستمر في المنطقة',
  'A service failure you had to manage and communicate':
    'فشل في الخدمة اضطررت لإدارته والحديث عنه',
  'How you balanced cost against service quality':
    'كيف وازنت بين التكلفة وجودة الخدمة',
  'Leading a team through a difficult change':
    'قيادة فريق عبر تغيير صعب',
  'Using data to find the real bottleneck in a process':
    'استخدام البيانات لكشف عنق الزجاجة الحقيقي في عملية',
  'Take responsibility for one operational metric and improve it':
    'تحمّل مسؤولية مقياس تشغيلي واحد وحسّنه',
  'Join an operations team and lead one improvement cycle':
    'انضم لفريق عمليات وقُد دورة تحسين واحدة',
  'Own an operational area and its budget and team':
    'تولَّ منطقة تشغيلية بميزانيتها وفريقها',
  'Run a continuous improvement programme':
    'أدر برنامج تحسين مستمر',
  'Own operations for a region or business unit':
    'تولَّ العمليات لمنطقة أو وحدة أعمال',
  'Set the operating model and standards across sites':
    'ضع نموذج التشغيل ومعاييره عبر المواقع',
  'Own the project plan, scope, budget, schedule and risk register':
    'يتولّى خطة المشروع ونطاقه وميزانيته وجدوله وسجل مخاطره',
  'Coordinate cross-functional contributors and hold them to commitments':
    'ينسّق المساهمين من فرق متعددة ويلزمهم بالتزاماتهم',
  'Manage dependencies and unblock teams quickly when they stall':
    'يدير الاعتماديات ويزيل عوائق الفرق بسرعة حين تتعطّل',
  'Communicate status, risk and trade-offs to stakeholders at every level':
    'يوصل الحالة والمخاطر والمقايضات إلى المسؤولين في كل مستوى',
  'Close out the project properly, capturing what was learned':
    'يغلق المشروع كما ينبغي ويوثّق ما تعلّمه الفريق',
  'A project that slipped and what you did about it':
    'مشروع تأخر وما فعلته بشأنه',
  'Managing a stakeholder who wanted a different scope':
    'إدارة مسؤول أراد نطاقاً مختلفاً',
  'Escalating: when and how you would':
    'التصعيد: متى وكيف تفعله',
  'Closing a project and reporting on its actual benefit':
    'إغلاق مشروع وتقديم تقرير عن فائدته الفعلية',
  'Coordinate a small project with a real deadline and budget':
    'نسّق مشروعاً صغيراً بموعد وميزانية حقيقيين',
  'Get certified and volunteer to run a team project':
    'احصل على شهادة وتطوّع لإدارة مشروع لفريق',
  'Own a project end to end including risk and reporting':
    'تولَّ مشروعاً من طرف إلى طرف بما فيه المخاطر والتقارير',
  'Standardise the delivery practices on your team':
    'وحّد ممارسات التسليم في فريقك',
  'Lead a portfolio of projects and the methodology':
    'قُد محفظة مشاريع ومنهجيتها',
  'Coach and develop project managers across the business':
    'درّب مديري المشاريع وطوّرهم في أنحاء الشركة',
  'Map new markets, partnerships and revenue opportunities and size them':
    'يرسم خرائط الأسواق والشراكات وفرص الإيراد الجديدة ويقدّر حجمها',
  'Build business cases and commercial models for proposals':
    'يبني دراسات جدوى ونماذج تجارية للعروض',
  'Negotiate partnership and supplier agreements':
    'يتفاوض على اتفاقات الشراكات والمورّدين',
  'Own a pipeline of opportunities from introduction through to signature':
    'يتولّى سلسلة فرص من التعريف حتى التوقيع',
  'Review performance of existing commercial relationships':
    'يراجع أداء العلاقات التجارية القائمة',
  'A deal you lost and the post-mortem you ran':
    'صفقة خسرتها والمراجعة التي أجريتها بعدها',
  'Structuring a partnership where incentives misaligned':
    'بناء شراكة تتعارض فيها الحوافز',
  'Sizing a market with imperfect data':
    'تقدير حجم سوق ببيانات ناقصة',
  'Building credibility with a partner who does not know you':
    'بناء الثقة مع شريك لا يعرفك',
  'Own a revenue number for a product line or territory':
    'تولَّ رقم إيراد لخط منتجات أو منطقة',
  'Build and pitch a small partnership proposal':
    'ابنِ عرض شراكة صغيراً واعرضه',
  'Own a commercial pipeline with real revenue attached':
    'تولَّ سلسلة فرص تجارية بإيراد حقيقي',
  'Negotiate and manage commercial agreements independently':
    'تفاوض على الاتفاقات التجارية وأدرها باستقلال',
  'Own commercial strategy and the partnerships that deliver it':
    'تولَّ الاستراتيجية التجارية والشراكات التي تنفّذها',
  'Build the business development function':
    'ابنِ وظيفة تطوير الأعمال',
  'Identify and validate a market opportunity worth pursuing':
    'يحدّد فرصة سوقية تستحق السعي ويتحقق منها',
  'Build and test a business model with real customers':
    'يبني نموذج عمل ويختبره مع عملاء حقيقيين',
  'Lead hiring, culture, finance and operations as the team grows':
    'يقود التوظيف والثقافة والمالية والعمليات مع نمو الفريق',
  'Manage cash flow, funding and commercial risk personally':
    'يدير التدفق النقدي والتمويل والمخاطر التجارية بنفسه',
  'Decide where the next hour and the next dollar should go':
    'يقرر أين تذهب الساعة القادمة والدولار القادم',
  'A business decision you got wrong and what it cost':
    'قرار عمل أخطأت فيه وما كلّفك',
  'How you knew an idea was not going to work':
    'كيف عرفت أن فكرة لن تنجح',
  'Managing cash flow when revenue is lumpy':
    'إدارة التدفق النقدي حين تكون الإيرادات متقطعة',
  'Hiring your first employee and what you learned':
    'توظيف أول موظف وما تعلّمته',
  'Sell one service or product to a paying customer':
    'بِع خدمة أو منتجاً لعميل يدفع',
  'Run a small freelance business for six months':
    'أدر عملاً حراً صغيراً لستة أشهر',
  'Grow past founder-only delivery with a small team':
    'تجاوز التسليم بالمؤسس وحده بفريق صغير',
  'Build repeatable processes you can hand over':
    'ابنِ عمليات قابلة للتكرار يمكنك تسليمها',
  'Own multiple revenue streams or an investment portfolio':
    'تولَّ مصادر إيراد متعددة أو محفظة استثمارية',
  'Mentor other founders and invest in the ecosystem':
    'وجّه مؤسسين آخرين واستثمر في المنظومة',
  'Identify, assess and prioritise risks across the organisation':
    'يحدّد المخاطر في المؤسسة ويقيّمها ويرتّبها',
  'Maintain the risk register and keep it honest and current':
    'يحافظ على سجل المخاطر صادقاً ومحدّثاً',
  'Model likelihood and impact, including scenario and stress testing':
    'ينمذج الاحتمال والأثر، بما في ذلك تحليل السيناريوهات واختبار الضغط',
  'Coordinate risk mitigation plans with accountable owners':
    'ينسّق خطط معالجة المخاطر مع مسؤولين محددين',
  'Report the risk position to leadership and the board':
    'يقدّم تقرير وضع المخاطر إلى القيادة ومجلس الإدارة',
  'A risk you identified that others had missed':
    'خطر كشفته ولم يلحظه غيرك',
  'How you scored likelihood and impact and defended it':
    'كيف قدّرت الاحتمال والأثر ودافعت عن تقديرك',
  'A risk that was accepted and what happened':
    'خطر قُبلت مخاطره وما حدث بعدها',
  'Communicating risk to a board without alarming them':
    'شرح المخاطر لمجلس الإدارة دون إثارة قلقهم',
  'Work in credit risk, assurance or a risk team':
    'اعمل في مخاطر الائتمان أو الضمان أو فريق مخاطر',
  'Complete an FRM or risk qualification and work in the function':
    'أكمل شهادة FRM أو مؤهلاً في المخاطر واعمل في المجال',
  'Own a risk domain and its register':
    'تولَّ مجال مخاطر وسجله',
  'Run scenario testing and reporting':
    'أدر اختبار السيناريوهات وتقاريرها',
  'Own the enterprise risk framework':
    'تولَّ إطار مخاطر المؤسسة',
  'Advise the board and the executive on risk appetite':
    'انصح مجلس الإدارة والإدارة التنفيذية في شهية المخاطر',
  // --- Certification notes: the name stays Latin, the gloss is Arabic ----
  'MBA (optional but common)':
    'ماجستير إدارة أعمال (اختياري لكنه شائع)',
  'SBA Small Business Development Program advisor (optional)':
    'مستشار في برنامج تطوير الأعمال الصغيرة SBA (اختياري)',
  'SCORE mentoring (as mentee)':
    'إرشاد SCORE (بصفتك متلقّياً للإرشاد)',
  'PMP (Project Management Professional)':
    'PMP (محترف إدارة المشاريع)',
  'FRM (Financial Risk Manager)':
    'FRM (مدير مخاطر مالي)',
  'PRM (Professional Risk Manager)':
    'PRM (مدير مخاطر محترف)',
  'Certified Kubernetes Administrator (CKA)':
    'CKA (مسؤول Kubernetes معتمد)',
  'IRMA certification':
    'شهادة IRMA',
  // --- Security, operations and supply chain, below the fold ------------
  'Monitor Security Information and Event Management (SIEM) telemetry for anomalies':
    'يراقب بيانات أنظمة إدارة المعلومات والأحداث الأمنية (SIEM) لكشف الشذوذ',
  'Perform periodic vulnerability scans and penetration assessments':
    'يجري فحصاً دورياً للثغرات وتقييماً للاختراق',
  'Triage and investigate potential security incidents and malware indicators':
    'يفرز الحوادث الأمنية المحتملة ومؤشرات البرمجيات الخبيثة ويحقّق فيها',
  'Ensure compliance with industry standards (SOC2, ISO 27001, GDPR)':
    'يضمن الامتثال لمعايير القطاع (SOC2 وISO 27001 وGDPR)',
  'Conduct security awareness training and phishing simulations for employees':
    'ينفّذ تدريباً على الوعي الأمني ومحاكاة تصيّد للموظفين',
  'Walkthrough of the cyber kill chain and MITRE ATT&CK matrix':
    'شرح سلسلة الاختراق ومصفوفة MITRE ATT&CK',
  'How to isolate and investigate a compromised workstation':
    'كيف تعزل جهازاً مخترقاً وتحقق فيه',
  'Configuring firewalls, IDS/IPS, and zero trust architecture':
    'إعداد الجدران النارية وأنظمة كشف ومنع الاختراق ومعمارية الثقة المعدومة',
  'Communication protocols during an active data breach':
    'قواعد التواصل أثناء اختراق بيانات جارٍ',
  'Build a home lab and detect a simulated attack end to end':
    'ابنِ مختبراً منزلياً واكشف هجوماً محاكى من طرف إلى طرف',
  'Complete a security fundamentals certification and apply it in a lab':
    'أكمل شهادة في أساسيات الأمن وطبّقها في مختبر',
  'Own detection rules for a log source':
    'تولَّ قواعد الكشف لمصدر سجلات',
  'Run incident response for a real or simulated breach':
    'أدر الاستجابة لحادث اختراق حقيقي أو محاكى',
  'Design the security monitoring and detection strategy':
    'صمّم استراتيجية المراقبة والكشف الأمني',
  'Lead compliance audits and security architecture':
    'قُد تدقيق الامتثال والمعمارية الأمنية',
  'Threat model new products and features before they ship':
    'ينمذج تهديدات المنتجات والميزات الجديدة قبل إطلاقها',
  'Embed secure defaults into the frameworks and pipelines engineers already use':
    'يزرع الإعدادات الآمنة الافتراضية في الأطر وخطوط العمل التي يستخدمها المهندسون',
  'Lead security reviews of architecture and high-risk changes':
    'يقود المراجعات الأمنية للمعمارية والتغييرات عالية الخطورة',
  'Turn findings into durable fixes rather than one-off patches':
    'يحوّل النتائج إلى إصلاحات دائمة لا إلى ترقيع لمرة واحدة',
  'Coach engineers on secure design and remediation patterns':
    'يدرّب المهندسين على التصميم الآمن وأنماط المعالجة',
  'Running a threat model for a payments flow':
    'إجراء نمذجة تهديدات لمسار مدفوعات',
  'Explaining a vulnerability class you found and how it was permanently fixed':
    'شرح نوع ثغرة كشفته وكيف أُصلحت نهائياً',
  'Designing authorisation boundaries for a multi-tenant system':
    'تصميم حدود التصريح لنظام متعدد المستأجرين',
  'Balancing remediation urgency with release pressure':
    'الموازنة بين عجلة المعالجة وضغط الإصدار',
  'Complete a hands-on security certification and build a lab':
    'أكمل شهادة أمن عملية وابنِ مختبراً',
  'Contribute security fixes to an open-source project':
    'ساهم بإصلاحات أمنية في مشروع مفتوح المصدر',
  'Own security for a product area including threat modelling':
    'تولَّ الأمن لمنطقة منتج بما فيه نمذجة التهديدات',
  'Embed secure defaults into the build pipeline':
    'ازرع الإعدادات الآمنة الافتراضية في خط البناء',
  'Define the application security strategy across engineering':
    'حدّد استراتيجية أمن التطبيقات عبر الهندسة',
  'Lead the security engineering team and its standards':
    'قُد فريق هندسة الأمن ومعاييره',
  'Scope, plan and deliver security and control assessments against recognised frameworks':
    'يحدّد نطاق تقييمات الأمن والضوابط ويخطّط لها وينفّذها وفق أطر معتمدة',
  'Test controls and gather evidence that withstands audit scrutiny':
    'يختبر الضوابط ويجمع أدلة تصمد أمام التدقيق',
  'Write risk assessments with clear ratings and remediation guidance':
    'يكتب تقييمات مخاطر بتصنيفات واضحة وإرشادات معالجة',
  'Advise leadership on risk acceptance and control investment':
    'ينصح القيادة في قبول المخاطر والاستثمار في الضوابط',
  'Support certification readiness for frameworks such as ISO 27001 or SOC 2':
    'يدعم الجاهزية للشهادات في أطر مثل ISO 27001 أو SOC 2',
  'Testing a control when the evidence trail is incomplete':
    'اختبار ضابط حين يكون أثر الأدلة ناقصاً',
  'Explaining a risk rating to a non-technical executive':
    'شرح تصنيف مخاطر لمسؤول تنفيذي غير تقني',
  'Difference between a policy, a procedure and a control':
    'الفرق بين السياسة والإجراء والضابط',
  'Handling a client who pushes back on a finding':
    'التعامل مع عميل يعترض على نتيجة',
  'Work in an IT or assurance function and study for CISA':
    'اعمل في وظيفة تقنية أو ضمان وادرس لشهادة CISA',
  'Complete a control assessment of a system you know well':
    'أكمل تقييم ضوابط لنظام تعرفه جيداً',
  'Own assurance engagements end to end':
    'تولَّ مهام الضمان من طرف إلى طرف',
  'Build reusable assessment tooling and checklists':
    'ابنِ أدوات وقوائم فحص قابلة لإعادة الاستخدام',
  'Lead a practice area and the methodology behind it':
    'قُد مجال ممارسة والمنهجية وراءه',
  'Own multiple client engagements and their business relationships':
    'تولَّ عدة مهام لعملاء وعلاقاتها التجارية',
  'Forecast demand and plan supply to meet service levels at lowest cost':
    'يتنبأ بالطلب ويخطّط التوريد لتحقيق مستويات الخدمة بأقل تكلفة',
  'Manage inventory across raw materials, work in progress and finished goods':
    'يدير المخزون من المواد الخام والإنتاج تحت التشغيل والمنتجات الجاهزة',
  'Own supplier relationships, performance and sourcing decisions':
    'يتولّى علاقات المورّدين وأداءهم وقرارات التوريد',
  'Coordinate logistics, warehousing and distribution with partners':
    'ينسّق اللوجستيات والتخزين والتوزيع مع الشركاء',
  'Reduce supply risk through dual sourcing and contingency planning':
    'يقلّل مخاطر التوريد بمصادر بديلة وتخطيط للطوارئ',
  'A stockout you caused and how you recovered it':
    'نفاد مخزون تسبّبت فيه وكيف عالجته',
  'Balancing a costly expediting decision against stock risk':
    'الموازنة بين قرار تعجيل مكلف ومخاطر نفاد المخزون',
  'Negotiating with a supplier who has all the power':
    'التفاوض مع مورّد يملك كل القوة',
  'Improving forecast accuracy with limited data':
    'تحسين دقة التنبؤ ببيانات محدودة',
  'Work in planning or procurement and own a supply metric':
    'اعمل في التخطيط أو المشتريات وتولَّ مقياس توريد',
  'Complete a planning certification and apply it to a live category':
    'أكمل شهادة تخطيط وطبّقها على فئة قائمة',
  'Own a category or a planning cycle end to end':
    'تولَّ فئة أو دورة تخطيط من طرف إلى طرف',
  'Lead supplier reviews and improvement plans':
    'قُد مراجعات المورّدين وخطط تحسينهم',
  'Own network design and supply risk':
    'تولَّ تصميم الشبكة ومخاطر التوريد',
  'Lead the supply chain function and its strategy':
    'قُد وظيفة سلسلة التوريد واستراتيجيتها',
  'Maintain demand forecasts and translate them into replenishment plans':
    'يحافظ على تنبؤات الطلب ويحوّلها إلى خطط إعادة تعبئة',
  'Set and review safety stock, reorder points and order quantities':
    'يحدّد مخزون الأمان ونقاط إعادة الطلب وكمياته ويراجعها',
  'Monitor availability, inventory turns and working capital against target':
    'يراقب التوفّر ودوران المخزون ورأس المال العامل مقابل المستهدف',
  'Balance availability against excess and obsolescence risk':
    'يوازن بين التوفّر ومخاطر الفائض والتقادم',
  'Run the monthly planning cycle with sales, production and supply':
    'يدير دورة التخطيط الشهرية مع المبيعات والإنتاج والتوريد',
  'Choosing a reorder point under uncertain demand':
    'اختيار نقطة إعادة الطلب في ظل طلب غير مؤكد',
  'A forecast that kept being wrong and what you changed':
    'تنبؤ ظل خاطئاً وما غيّرته',
  'The trade-off between service level and working capital':
    'المقايضة بين مستوى الخدمة ورأس المال العامل',
  'Working with sales to change a forecast you believe is right':
    'العمل مع المبيعات لتغيير تنبؤ تظنه أنت صحيحاً',
  'Work in a planning team and own a forecast for a group of items':
    'اعمل في فريق تخطيط وتولَّ تنبؤ مجموعة أصناف',
  'Complete a planning certification and apply the concepts to live data':
    'أكمل شهادة تخطيط وطبّق مفاهيمها على بيانات حقيقية',
  'Own a category planning cycle':
    'تولَّ دورة تخطيط لفئة',
  'Improve parameters and explain the results':
    'حسّن المعايير واشرح النتائج',
  'Lead the integrated planning process across functions':
    'قُد عملية التخطيط المتكامل عبر الوظائف',
  'Design the planning model and systems':
    'صمّم نموذج التخطيط وأنظمته',
  'Run competitive sourcing events and negotiate commercial terms':
    'يدير عمليات توريد تنافسية ويتفاوض على الشروط التجارية',
  'Manage contracts, purchase orders and supplier relationships':
    'يدير العقود وأوامر الشراء وعلاقات المورّدين',
  'Track supplier performance on quality, delivery and cost':
    'يتابع أداء المورّدين في الجودة والتسليم والتكلفة',
  'Identify savings opportunities and realise them':
    'يكشف فرص التوفير ويحقّقها',
  'Ensure purchasing follows policy, and audit-ready documentation exists':
    'يضمن أن الشراء يتبع السياسة وأن التوثيق جاهز للتدقيق',
  'Negotiating with a supplier who raised prices mid-contract':
    'التفاوض مع مورّد رفع الأسعار في منتصف العقد',
  'Choosing between the cheapest bid and the best one':
    'الاختيار بين أرخص عرض وأفضله',
  'Handling a supply disruption from a single-source supplier':
    'التعامل مع انقطاع توريد من مورّد وحيد',
  'Justifying a contract award you know was not the cheapest':
    'تبرير ترسية عقد تعرف أنها ليست الأرخص',
  'Support sourcing events and observe the whole process end to end':
    'ادعم عمليات توريد وراقب العملية كاملة من طرف إلى طرف',
  'Own a small category of spend and its supplier relationships':
    'تولَّ فئة إنفاق صغيرة وعلاقات مورّديها',
  'Run sourcing events and own a category':
    'أدر عمليات توريد وتولَّ فئة',
  'Own contract compliance and supplier performance':
    'تولَّ امتثال العقود وأداء المورّدين',
  'Own category strategy and the total cost picture':
    'تولَّ استراتيجية الفئة وصورة التكلفة الإجمالية',
  'Lead the procurement function and its policy':
    'قُد وظيفة المشتريات وسياستها',
  'Coordinate shipments, bookings and carrier schedules against demand':
    'ينسّق الشحنات والحجوزات وجداول الناقلين مع الطلب',
  'Monitor delivery performance and resolve exceptions quickly':
    'يتابع أداء التسليم ويحل الاستثناءات بسرعة',
  'Maintain shipping documentation and customs paperwork accurately':
    'يحافظ على مستندات الشحن وأوراق الجمارك بدقة',
  'Track inventory movements and reconcile system records':
    'يتابع حركة المخزون ويطابق سجلات النظام',
  'Communicate delivery status to customers and internal teams':
    'يوصل حالة التسليم إلى العملاء والفرق الداخلية',
  'A shipment that went wrong and how you recovered it':
    'شحنة ساءت وكيف عالجتها',
  'Prioritising when many orders are late':
    'ترتيب الأولويات حين تتأخر طلبات كثيرة',
  'Reconciling a discrepancy between physical and system stock':
    'مطابقة فرق بين المخزون الفعلي ومخزون النظام',
  'Dealing with a carrier who misses a pickup window':
    'التعامل مع ناقل يفوّت نافذة الاستلام',
  'Work in a warehouse or distribution centre and learn the flow':
    'اعمل في مستودع أو مركز توزيع وتعلّم سير العمل',
  'Coordinate shipments for a small operation':
    'نسّق الشحنات لعملية صغيرة',
  'Own carrier relationships and delivery performance':
    'تولَّ علاقات الناقلين وأداء التسليم',
  'Improve a logistics process and measure it':
    'حسّن عملية لوجستية وقس أثرها',
  'Own distribution network decisions':
    'تولَّ قرارات شبكة التوزيع',
  'Lead the logistics team and its standards':
    'قُد فريق اللوجستيات ومعاييره',
  // --- Sales, below the fold --------------------------------------------
  'Prospect, qualify and progress opportunities through the pipeline':
    'يبحث عن العملاء المحتملين ويقيّم جدواهم ويدفع الفرص عبر سلسلة البيع',
  'Run discovery that establishes need, authority and timeline':
    'يجري لقاءات استكشاف تحدد الحاجة وصاحب القرار والجدول الزمني',
  'Present, demo and propose solutions that fit the customer’s actual problem':
    'يعرض الحلول ويقدّمها تجريبياً ويقترح ما يناسب مشكلة العميل الفعلية',
  'Manage the pipeline accurately and forecast with confidence':
    'يدير سلسلة الفرص بدقة ويتنبأ بثقة',
  'Look after existing accounts and grow them after the sale':
    'يرعى الحسابات القائمة وينمّيها بعد البيع',
  'A deal you lost and what you would change':
    'صفقة خسرتها وما كنت ستغيّره',
  'Qualifying a lead that looked good but was not':
    'تقييم عميل محتمل بدا واعداً ولم يكن كذلك',
  'Handling a price objection without discounting immediately':
    'التعامل مع اعتراض على السعر دون خصم فوري',
  'A time you had to forecast wrong and explain it':
    'مرة تنبأت فيها خطأ واضطررت لشرح ذلك',
  'Sell something — even inbound or phone — and track your own numbers':
    'بِع شيئاً، حتى لو وارداً أو هاتفياً، وتابع أرقامك بنفسك',
  'Complete a sales certification and work a real pipeline':
    'أكمل شهادة مبيعات واعمل على سلسلة فرص حقيقية',
  'Own a territory and hit quota consistently':
    'تولَّ منطقة وحقّق الحصة بانتظام',
  'Coach newer reps on discovery and pipeline discipline':
    'درّب المندوبين الجدد على الاستكشاف والانتظام في إدارة الفرص',
  'Own a strategic territory or named account group':
    'تولَّ منطقة استراتيجية أو مجموعة حسابات محددة',
  'Lead the sales team and the forecast process':
    'قُد فريق المبيعات وعملية التنبؤ',
  'Own the full sales cycle for mid-market and enterprise opportunities':
    'يتولّى دورة البيع كاملة لفرص الشركات المتوسطة والكبيرة',
  'Build multi-stakeholder relationships across the customer organisation':
    'يبني علاقات مع عدة مسؤولين داخل مؤسسة العميل',
  'Build account plans that find and grow expansion opportunities':
    'يبني خطط حسابات تكشف فرص التوسّع وتنمّيها',
  'Lead complex negotiations with legal, security and procurement':
    'يقود مفاوضات معقّدة مع القانون والأمن والمشتريات',
  'Own forecast accuracy for your book of business':
    'يتولّى دقة التنبؤ لمحفظة أعماله',
  'A complex deal with several stakeholders who disagreed':
    'صفقة معقّدة بعدة مسؤولين مختلفين',
  'Building a business case that survived finance scrutiny':
    'بناء دراسة جدوى صمدت أمام تدقيق المالية',
  'A customer whose business changed mid-cycle':
    'عميل تغيّر عمله في منتصف دورة البيع',
  'Negotiating with procurement on a deal you had already won':
    'التفاوض مع المشتريات في صفقة كنت قد كسبتها',
  'Close a full sales cycle and own the numbers':
    'أغلق دورة بيع كاملة وتولَّ الأرقام',
  'Move from inbound to larger, more complex deals':
    'انتقل من الطلبات الواردة إلى صفقات أكبر وأعقد',
  'Own a territory of mid-market accounts':
    'تولَّ منطقة من حسابات الشركات المتوسطة',
  'Build repeatable account plans and expansion motions':
    'ابنِ خطط حسابات قابلة للتكرار ومسارات توسّع',
  'Own strategic enterprise accounts and the executive relationships':
    'تولَّ حسابات مؤسسية استراتيجية وعلاقاتها التنفيذية',
  'Lead a team and the enterprise sales motion':
    'قُد فريقاً ومسار بيع الشركات الكبيرة',
  'Own CRM data quality, structure and reporting standards':
    'يتولّى جودة بيانات CRM وبنيته ومعايير تقاريره',
  'Design dashboards for pipeline, forecast and funnel performance':
    'يصمّم لوحات معلومات لأداء سلسلة الفرص والتنبؤ والمسار',
  'Automate manual sales processes and lead routing':
    'يؤتمت عمليات المبيعات اليدوية وتوزيع العملاء المحتملين',
  'Analyse funnel performance to find where revenue is lost':
    'يحلّل أداء المسار ليكشف أين تُفقد الإيرادات',
  'Equip the sales team with the tools and data they need':
    'يجهّز فريق المبيعات بالأدوات والبيانات التي يحتاجها',
  'Finding where a pipeline actually leaks':
    'كشف المكان الذي تتسرّب منه سلسلة الفرص فعلاً',
  'Improving forecast accuracy without constraining reps':
    'تحسين دقة التنبؤ دون تقييد المندوبين',
  'Handling conflicting definitions of pipeline between teams':
    'التعامل مع تعريفات متعارضة لسلسلة الفرص بين الفرق',
  'A request you pushed back on because it would damage data quality':
    'طلب اعترضت عليه لأنه سيضر بجودة البيانات',
  'Own a sales report and make it trusted':
    'تولَّ تقرير مبيعات واجعله موثوقاً',
  'Work in sales or as a revenue analyst and learn the systems':
    'اعمل في المبيعات أو كمحلل إيرادات وتعلّم الأنظمة',
  'Own the CRM structure and the core reporting':
    'تولَّ بنية CRM والتقارير الأساسية',
  'Build the forecasting process the team relies on':
    'ابنِ عملية التنبؤ التي يعتمد عليها الفريق',
  'Own the revenue operating system across teams':
    'تولَّ نظام تشغيل الإيرادات عبر الفرق',
  'Lead the revenue operations function and its tooling':
    'قُد وظيفة عمليات الإيرادات وأدواتها',
  'Own onboarding so new customers reach first value quickly':
    'يتولّى التهيئة ليصل العملاء الجدد إلى أول قيمة بسرعة',
  'Build success plans tied to the customer’s actual business goals':
    'يبني خطط نجاح مرتبطة بأهداف عمل العميل الفعلية',
  'Run regular business reviews and surface risk before it becomes churn':
    'يدير مراجعات دورية ويكشف المخاطر قبل أن تتحول إلى فقدان العميل',
  'Drive adoption of the product and the practices that make it stick':
    'يدفع تبنّي المنتج والممارسات التي تثبّته',
  'Identify and execute expansion opportunities within existing accounts':
    'يكشف فرص التوسّع داخل الحسابات القائمة وينفّذها',
  'An account you saved from churn and what you actually did':
    'حساب أنقذته من الفقدان وما فعلته فعلاً',
  'A customer asking for a refund — how you handled it':
    'عميل يطلب استرداداً — كيف تعاملت معه',
  'Balancing the customer’s requests with the value they need':
    'الموازنة بين طلبات العميل والقيمة التي يحتاجها',
  'Reading account health signals early':
    'قراءة مؤشرات صحة الحساب مبكراً',
  'Own onboarding for a set of customers and measure time to value':
    'تولَّ تهيئة مجموعة عملاء وقس زمن الوصول إلى القيمة',
  'Move from support into success with a real book':
    'انتقل من الدعم إلى نجاح العملاء بمحفظة حقيقية',
  'Own a book of enterprise accounts':
    'تولَّ محفظة حسابات مؤسسية',
  'Build the onboarding and review playbooks':
    'ابنِ أدلة التهيئة والمراجعة',
  'Own the success organisation and its strategy':
    'تولَّ تنظيم نجاح العملاء واستراتيجيته',
  'Design the customer lifecycle beyond the contract':
    'صمّم دورة حياة العميل بعد العقد',
  // --- Finance, below the fold ------------------------------------------
  'Build and maintain budgets, forecasts and rolling financial models':
    'يبني الميزانيات والتنبؤات والنماذج المالية المتجددة ويحافظ عليها',
  'Prepare monthly reporting with variance analysis and commentary':
    'يجهّز التقارير الشهرية بتحليل الفروق والتعليق عليها',
  'Model scenarios and assess the financial impact of business decisions':
    'ينمذج السيناريوهات ويقدّر الأثر المالي لقرارات العمل',
  'Partner with business teams to understand the drivers behind results':
    'يعمل مع فرق العمل لفهم المحركات وراء النتائج',
  'Improve reporting accuracy, speed and automation':
    'يحسّن دقة التقارير وسرعتها وأتمتتها',
  'A variance you had to explain and how you found the cause':
    'فرق اضطررت لشرحه وكيف وجدت سببه',
  'Building a forecast when the business is changing every month':
    'بناء تنبؤ حين يتغيّر العمل كل شهر',
  'Modelling a scenario with limited historical data':
    'نمذجة سيناريو ببيانات تاريخية محدودة',
  'A time you found an error in a number others had accepted':
    'مرة وجدت خطأً في رقم قبله الآخرون',
  'Build a forecast for a real business, even a small one':
    'ابنِ تنبؤاً لعمل حقيقي، ولو صغيراً',
  'Complete a financial modelling course and reproduce a published model':
    'أكمل دورة نمذجة مالية وأعد إنتاج نموذج منشور',
  'Own the forecast for a business area':
    'تولَّ التنبؤ لمنطقة عمل',
  'Become the trusted source of the numbers for a leadership team':
    'كن المصدر الموثوق للأرقام لدى فريق قيادي',
  'Own the group planning model':
    'تولَّ نموذج تخطيط المجموعة',
  'Shape planning practice and the finance team’s operating rhythm':
    'شكّل ممارسة التخطيط وإيقاع عمل فريق المالية',
  'Record transactions accurately and maintain the general ledger':
    'يسجّل المعاملات بدقة ويحافظ على دفتر الأستاذ العام',
  'Reconcile bank, debtor and creditor accounts to actual balances':
    'يطابق حسابات البنك والمدينين والدائنين مع الأرصدة الفعلية',
  'Prepare statutory accounts, management accounts and supporting schedules':
    'يجهّز الحسابات النظامية وحسابات الإدارة والجداول المساندة',
  'Ensure tax, payroll and statutory filing deadlines are met':
    'يضمن الالتزام بمواعيد الإقرارات الضريبية والرواتب والتقديم النظامي',
  'Maintain clear audit-ready documentation for every adjustment':
    'يحافظ على توثيق واضح جاهز للتدقيق لكل تعديل',
  'A reconciliation that did not balance and how you found the cause':
    'مطابقة لم تتوازن وكيف وجدت السبب',
  'Difference between accrual and cash accounting':
    'الفرق بين محاسبة الاستحقاق والمحاسبة النقدية',
  'A transaction you were unsure how to treat':
    'معاملة لم تكن متأكداً كيف تعالجها',
  'Month-end close: what you do first and why':
    'إقفال الشهر: ما تفعله أولاً ولماذا',
  'Work in a finance team doing reconciliations and month-end close':
    'اعمل في فريق مالية يقوم بالمطابقات وإقفال الشهر',
  'Complete an accounting qualification and apply it in a live ledger':
    'أكمل مؤهلاً محاسبياً وطبّقه على دفتر أستاذ حقيقي',
  'Own a set of ledgers and the month-end close':
    'تولَّ مجموعة دفاتر وإقفال الشهر',
  'Prepare management accounts independently':
    'جهّز حسابات الإدارة باستقلال',
  'Own statutory reporting and the finance calendar':
    'تولَّ التقارير النظامية وتقويم المالية',
  'Lead the finance function and its controls':
    'قُد وظيفة المالية وضوابطها',
  'Assess client financial position, goals, risk tolerance and dependencies':
    'يقيّم الوضع المالي للعميل وأهدافه وقدرته على تحمّل المخاطر والتزاماته',
  'Build and review investment, retirement and protection strategies':
    'يبني استراتيجيات الاستثمار والتقاعد والحماية ويراجعها',
  'Advise on tax-efficient structures, estate considerations and liabilities':
    'ينصح في الهياكل الضريبية الكفؤة واعتبارات الميراث والالتزامات',
  'Monitor portfolios and rebalance as circumstances change':
    'يتابع المحافظ ويعيد توازنها مع تغيّر الظروف',
  'Deliver reviews and recommendations in language clients understand':
    'يقدّم المراجعات والتوصيات بلغة يفهمها العميل',
  'A client whose plan you had to challenge':
    'عميل اضطررت لمساءلة خطته',
  'Explaining market risk to someone without a finance background':
    'شرح مخاطر السوق لمن لا خلفية مالية لديه',
  'Behaviour under loss and what you would do differently':
    'السلوك عند الخسارة وما كنت ستفعله مختلفاً',
  'A conflict between the client’s preference and their stated goal':
    'تعارض بين تفضيل العميل وهدفه المعلن',
  'Complete a financial planning qualification and build a client plan for a real person':
    'أكمل مؤهلاً في التخطيط المالي وابنِ خطة لشخص حقيقي',
  'Work in a bank or wealth firm and support advisers':
    'اعمل في بنك أو شركة ثروات وادعم المستشارين',
  'Own a book of client plans and the reviews':
    'تولَّ محفظة خطط عملاء ومراجعاتها',
  'Build a niche around a client segment':
    'ابنِ تخصصاً حول شريحة عملاء',
  'Lead a team of planners and the practice':
    'قُد فريق مخططين والممارسة نفسها',
  'Set advice strategy and the firm’s growth plan':
    'ضع استراتيجية المشورة وخطة نمو الشركة',
  'Research companies and industries, building a defensible investment thesis':
    'يدرس الشركات والقطاعات ويبني فرضية استثمارية قابلة للدفاع',
  'Build financial models that forecast revenue, costs and valuation':
    'يبني نماذج مالية تتنبأ بالإيرادات والتكاليف والتقييم',
  'Track results against expectations and update the thesis honestly':
    'يتابع النتائج مقابل التوقعات ويحدّث الفرضية بصدق',
  'Write research notes and make recommendations with clear risks':
    'يكتب مذكرات بحث ويقدّم توصيات بمخاطر واضحة',
  'Present to portfolio managers and answer challenging questions':
    'يعرض على مديري المحافظ ويجيب عن أسئلة صعبة',
  'A thesis that turned out wrong and what you learned':
    'فرضية ثبت خطؤها وما تعلّمته',
  'Building a model when the company is pre-revenue':
    'بناء نموذج لشركة قبل تحقيق إيرادات',
  'A company you cannot build a thesis on':
    'شركة لا يمكن بناء فرضية عليها',
  'Valuation of a business with no earnings':
    'تقييم عمل بلا أرباح',
  'Build and defend a stock pitch as part of a university programme':
    'ابنِ عرضاً لسهم ودافع عنه ضمن برنامج جامعي',
  'Work in corporate finance or research as an analyst':
    'اعمل في تمويل الشركات أو البحث كمحلل',
  'Own coverage of a sector and publish research':
    'تولَّ تغطية قطاع وانشر البحث',
  'Build models used by portfolio managers':
    'ابنِ نماذج يستخدمها مديرو المحافظ',
  'Manage a portfolio and its risk':
    'أدر محفظة ومخاطرها',
  'Lead the research process and the team’s standard of proof':
    'قُد عملية البحث ومعيار الإثبات لدى الفريق',
  'Advise on personal and corporate tax position, including planning opportunities':
    'ينصح في المركز الضريبي للأفراد والشركات، بما في ذلك فرص التخطيط',
  'Prepare and review tax returns and supporting computations':
    'يجهّز الإقرارات الضريبية والحسابات المساندة ويراجعها',
  'Keep up to date with legislative change and advise clients proactively':
    'يتابع التغييرات التشريعية وينصح العملاء استباقياً',
  'Represent clients in disputes and manage correspondence with authorities':
    'يمثّل العملاء في النزاعات ويدير المراسلات مع الجهات الرسمية',
  'Ensure advice is documented, defensible and compliant with professional standards':
    'يضمن أن المشورة موثّقة وقابلة للدفاع ومطابقة للمعايير المهنية',
  'A tax position you were willing to defend publicly':
    'مركز ضريبي كنت مستعداً للدفاع عنه علناً',
  'A change in law that affected clients you advise':
    'تغيير قانوني أثّر في عملاء تنصحهم',
  'Finding the error in a client’s prior filing':
    'اكتشاف خطأ في إقرار سابق لعميل',
  'Balancing commercial advice with compliance risk':
    'الموازنة بين المشورة التجارية ومخاطر الامتثال',
  'Work in a tax practice and support compliance and advisory':
    'اعمل في ممارسة ضريبية وادعم الامتثال والمشورة',
  'Complete a tax qualification and assist on live engagements':
    'أكمل مؤهلاً ضريبياً وساعد في مهام قائمة',
  'Own client compliance and advise on positions':
    'تولَّ امتثال العملاء وانصح في المراكز الضريبية',
  'Build planning relationships with business clients':
    'ابنِ علاقات تخطيط مع عملاء من الشركات',
  'Lead complex advisory engagements':
    'قُد مهام مشورة معقّدة',
  'Own the technical standards of the practice':
    'تولَّ المعايير التقنية للممارسة',
  'Monitor cash positions across entities, banks and currencies daily':
    'يراقب المراكز النقدية يومياً عبر الكيانات والبنوك والعملات',
  'Forecast short-term liquidity and funding requirements':
    'يتنبأ بالسيولة قصيرة الأجل واحتياجات التمويل',
  'Execute payments, set up banking facilities and manage signatories':
    'ينفّذ المدفوعات ويفتح التسهيلات المصرفية ويدير الموقّعين',
  'Manage counterparty exposure, bank ratings and financial risk policy':
    'يدير التعرض للأطراف المقابلة وتصنيفات البنوك وسياسة المخاطر المالية',
  'Reduce idle balances and optimise interest and hedging outcomes':
    'يقلّل الأرصدة الراكدة ويحسّن نتائج الفائدة والتحوّط',
  'A liquidity squeeze you had to manage':
    'ضغط سيولة اضطررت لإدارته',
  'Choosing between spot and forward for an exposure':
    'الاختيار بين السعر الفوري والآجل لتعرض مالي',
  'Counterparty limits and why they exist':
    'حدود الأطراف المقابلة ولماذا توجد',
  'Reconciling a cash position that did not match the bank':
    'مطابقة مركز نقدي لم يطابق البنك',
  'Work in treasury operations or financial control':
    'اعمل في عمليات الخزينة أو الرقابة المالية',
  'Own a daily cash reporting process and automate it':
    'تولَّ عملية تقرير نقدي يومي وأتمتها',
  'Own forecasting and bank relationships':
    'تولَّ التنبؤ والعلاقات المصرفية',
  'Implement treasury management tooling':
    'طبّق أدوات إدارة الخزينة',
  'Own funding strategy and financial risk policy':
    'تولَّ استراتيجية التمويل وسياسة المخاطر المالية',
  'Lead the treasury function and its controls':
    'قُد وظيفة الخزينة وضوابطها',
  // --- Human resources, below the fold ----------------------------------
  'Partner with hiring managers to define the role, profile and interview plan':
    'يعمل مع مديري التوظيف لتحديد الدور والملف المطلوب وخطة المقابلة',
  'Source candidates through targeted outreach, networks and job boards':
    'يجد المرشّحين بالتواصل المباشر والشبكات ولوحات الوظائف',
  'Screen applicants against defined criteria and keep the pipeline moving':
    'يفرز المتقدمين وفق معايير محددة ويحافظ على حركة مسار التوظيف',
  'Coordinate interviews, communicate decisions and manage candidate experience':
    'ينسّق المقابلات ويوصل القرارات ويدير تجربة المرشّح',
  'Negotiate and close offers, then hand over for a smooth onboarding':
    'يتفاوض على العروض ويغلقها ثم يسلّم لتهيئة سلسة',
  'A hard-to-fill role and how you sourced it':
    'دور صعب التعبئة وكيف وجدت مرشّحيه',
  'A candidate you wanted but the panel did not':
    'مرشّح أردته ولم ترده لجنة المقابلة',
  'Handling a candidate who has two competing offers':
    'التعامل مع مرشّح لديه عرضان متنافسان',
  'Red flags you spot in a CV or screening call':
    'مؤشرات تحذيرية تلاحظها في السيرة أو في مكالمة الفرز',
  'Recruit for a small business or a university society':
    'وظّف لعمل صغير أو لجمعية جامعية',
  'Source and close one role end to end on a job board':
    'ابحث عن مرشّحين وأغلق دوراً كاملاً عبر لوحة وظائف',
  'Own a hiring pipeline and its metrics':
    'تولَّ مسار توظيف ومقاييسه',
  'Build a sourcing strategy for a hard discipline':
    'ابنِ استراتيجية بحث عن مرشّحين لتخصص صعب',
  'Own talent acquisition strategy and the hiring manager relationship':
    'تولَّ استراتيجية استقطاب المواهب وعلاقة مدير التوظيف',
  'Lead a recruiting team across functions':
    'قُد فريق توظيف عبر وظائف متعددة',
  'Design and run structured hiring processes that are fair and evidence-based':
    'يصمّم عمليات توظيف منظمة عادلة قائمة على الأدلة وينفّذها',
  'Partner with hiring managers on role definition, scorecards and decisions':
    'يعمل مع مديري التوظيف في تحديد الدور وبطاقات التقييم والقرارات',
  'Own candidate experience measurement and improve it systematically':
    'يتولّى قياس تجربة المرشّح ويحسّنها بانتظام',
  'Develop sourcing strategy across channels and build talent pipelines':
    'يطوّر استراتيجية البحث عبر القنوات ويبني مسارات للمواهب',
  'Report hiring metrics and identify where the funnel is losing people':
    'يقدّم مقاييس التوظيف ويكشف أين يفقد المسار المرشّحين',
  'Redesigning a hiring process and measuring the effect':
    'إعادة تصميم عملية توظيف وقياس أثرها',
  'A disputed hiring decision and how you handled it':
    'قرار توظيف متنازع عليه وكيف تعاملت معه',
  'Reducing bias in a selection process':
    'تقليل التحيز في عملية الاختيار',
  'Handling a role that has been open for a year':
    'التعامل مع دور مفتوح منذ سنة',
  'Own the full process for a family of roles':
    'تولَّ العملية كاملة لعائلة من الأدوار',
  'Design and pilot a structured interview for one role':
    'صمّم مقابلة منظمة لدور واحد وجرّبها',
  'Own hiring for a business unit and its metrics':
    'تولَّ التوظيف لوحدة أعمال ومقاييسه',
  'Standardise scorecards across interviewers':
    'وحّد بطاقات التقييم بين المقابلين',
  'Own the hiring strategy and the manager partnership':
    'تولَّ استراتيجية التوظيف والشراكة مع المديرين',
  'Build the talent acquisition function and its standards':
    'ابنِ وظيفة استقطاب المواهب ومعاييرها',
  'Advise managers and employees on policies, benefits and employment matters':
    'ينصح المديرين والموظفين في السياسات والمزايا وشؤون العمل',
  'Administer onboarding, records, contracts and the employee lifecycle':
    'يدير التهيئة والسجلات والعقود ودورة حياة الموظف',
  'Handle employee relations cases with care and consistency':
    'يتعامل مع حالات علاقات الموظفين بعناية واتساق',
  'Maintain accurate people records and handle sensitive data responsibly':
    'يحافظ على دقة سجلات الأفراد ويتعامل مع البيانات الحساسة بمسؤولية',
  'Support engagement, absence and performance processes':
    'يدعم عمليات الاندماج والغياب والأداء',
  'A difficult employee conversation you handled':
    'محادثة صعبة مع موظف أدرتها',
  'A policy gap you found and closed':
    'ثغرة في سياسة كشفتها وأغلقتها',
  'Keeping sensitive data safe in a small team':
    'حفظ البيانات الحساسة في فريق صغير',
  'A case where you had to say no to a manager':
    'حالة اضطررت فيها لرفض طلب مدير',
  'Work in an HR or people team and own the casework and records':
    'اعمل في فريق موارد بشرية وتولَّ الحالات والسجلات',
  'Get certified and support a live HR operation':
    'احصل على شهادة وادعم عمليات موارد بشرية قائمة',
  'Own employee relations for a business unit':
    'تولَّ علاقات الموظفين لوحدة أعمال',
  'Own the employee lifecycle processes end to end':
    'تولَّ عمليات دورة حياة الموظف من طرف إلى طرف',
  'Own policy and the legal exposure behind it':
    'تولَّ السياسة والتعرض القانوني وراءها',
  'Lead the HR function and its standards':
    'قُد وظيفة الموارد البشرية ومعاييرها',
  'Advise leaders on organisation design, workforce planning and talent decisions':
    'ينصح القادة في تصميم التنظيم وتخطيط القوى العاملة وقرارات المواهب',
  'Coach managers on performance, development and difficult people decisions':
    'يدرّب المديرين على الأداء والتطوير والقرارات الصعبة المتعلقة بالأفراد',
  'Translate business plans into people plans and workforce budgets':
    'يحوّل خطط العمل إلى خطط أفراد وميزانيات قوى عاملة',
  'Use people data to identify patterns and recommend action':
    'يستخدم بيانات الأفراد لكشف الأنماط والتوصية بالعمل',
  'Lead change with the business, not alongside it':
    'يقود التغيير مع العمل لا بجانبه',
  'A reorganisation you advised on and the human outcome':
    'إعادة تنظيم نصحت بها وأثرها على الناس',
  'A performance case you handled as a business partner':
    'حالة أداء أدرتها كشريك للأعمال',
  'Where you disagreed with a leader about people decisions':
    'أين اختلفت مع قائد في قرارات تخص الأفراد',
  'How you used data to influence an executive team':
    'كيف استخدمت البيانات للتأثير في فريق تنفيذي',
  'Support a business unit as an HR generalist and learn the business':
    'ادعم وحدة أعمال كأخصائي موارد بشرية عام وتعلّم العمل',
  'Coach managers and lead reviews for a team':
    'درّب المديرين وقُد مراجعات لفريق',
  'Partner with a full business unit and its leadership':
    'كن شريكاً لوحدة أعمال كاملة وقيادتها',
  'Own workforce planning for a function':
    'تولَّ تخطيط القوى العاملة لوظيفة',
  'Partner with executives on organisation-wide decisions':
    'كن شريكاً للإدارة التنفيذية في قرارات على مستوى المؤسسة',
  'Lead the HR business partnering model':
    'قُد نموذج شراكة الموارد البشرية مع الأعمال',
  'Run needs analysis with managers before designing any programme':
    'يجري تحليل احتياجات مع المديرين قبل تصميم أي برنامج',
  'Design learning journeys, materials and assessments that fit the gap':
    'يصمّم رحلات تعلّم ومواد وتقييمات تناسب الفجوة',
  'Facilitate workshops and programmes to a professional standard':
    'يسهّل ورشاً وبرامج بمستوى مهني',
  'Measure learning impact beyond attendance and satisfaction scores':
    'يقيس أثر التعلّم بما يتجاوز الحضور ودرجات الرضا',
  'Maintain compliance training and keep records defensible':
    'يحافظ على تدريب الامتثال ويجعل السجلات قابلة للدفاع',
  'A programme that did not change behaviour and what you changed':
    'برنامج لم يغيّر السلوك وما غيّرته أنت',
  'Running a needs analysis with a sceptical manager':
    'إجراء تحليل احتياجات مع مدير متشكّك',
  'Facilitating for a senior audience that disagrees with you':
    'تيسير جلسة لجمهور من القيادة يخالفك الرأي',
  'Measuring learning impact honestly':
    'قياس أثر التعلّم بصدق',
  'Design and deliver a workshop and measure whether it changed anything':
    'صمّم ورشة وقدّمها وقس إن كانت غيّرت شيئاً',
  'Support an existing academy as a coordinator':
    'ادعم أكاديمية قائمة كمنسّق',
  'Own a learning programme for a population':
    'تولَّ برنامج تعلّم لمجموعة موظفين',
  'Build the curriculum and the measurement around it':
    'ابنِ المنهج والقياس المحيط به',
  'Own the learning strategy across the organisation':
    'تولَّ استراتيجية التعلّم على مستوى المؤسسة',
  'Build the capability and coach the team that delivers it':
    'ابنِ القدرة ودرّب الفريق الذي ينفّذها',
  'Benchmark pay against market data and recommend salary structures':
    'يقارن الرواتب ببيانات السوق ويوصي بهياكل الأجور',
  'Run the annual salary review cycle with clear, defensible guidelines':
    'يدير دورة مراجعة الرواتب السنوية بمعايير واضحة قابلة للدفاع',
  'Administer benefit programmes and explain them to employees':
    'يدير برامج المزايا ويشرحها للموظفين',
  'Model the cost impact of pay and benefits changes':
    'ينمذج أثر التكلفة لتغييرات الأجور والمزايا',
  'Check pay equity across the organisation and act on what you find':
    'يفحص عدالة الأجور في المؤسسة ويتصرّف بناءً على ما يجده',
  'A salary structure you had to defend to leaders':
    'هيكل أجور اضطررت للدفاع عنه أمام القيادة',
  'Pay equity findings and how you handled the conversation':
    'نتائج فحص عدالة الأجور وكيف أدرت المحادثة',
  'A benefits trade-off between cost and take-up':
    'مقايضة بين تكلفة المزايا ونسبة استخدامها',
  'Budget constraints during a salary review cycle':
    'قيود الميزانية أثناء دورة مراجعة الرواتب',
  'Support a salary review cycle and learn the data':
    'ادعم دورة مراجعة رواتب وتعلّم البيانات',
  'Complete a compensation course and apply it to real job data':
    'أكمل دورة تعويضات وطبّقها على بيانات وظائف حقيقية',
  'Own benchmarking and the salary review cycle':
    'تولَّ المقارنة بالسوق ودورة مراجعة الرواتب',
  'Model benefit and reward change options':
    'نمذج خيارات تغيير المزايا والمكافآت',
  'Own total rewards strategy and the budget':
    'تولَّ استراتيجية إجمالي المكافآت وميزانيتها',
  'Advise executives on pay positioning':
    'انصح الإدارة التنفيذية في تموضع الأجور',
  'Run payroll and people processes accurately and on time':
    'يشغّل الرواتب وعمليات الأفراد بدقة وفي وقتها',
  'Maintain the HR systems, data quality and integrations':
    'يحافظ على أنظمة الموارد البشرية وجودة البيانات والتكاملات',
  'Own reporting people depend on, from headcount to absence':
    'يتولّى التقارير التي يعتمد عليها الفريق، من أعداد الموظفين إلى الغياب',
  'Improve the employee journey through better operational processes':
    'يحسّن رحلة الموظف بعمليات تشغيلية أفضل',
  'Handle the operational detail behind every people change':
    'يتعامل مع التفاصيل التشغيلية وراء كل تغيير يخص الأفراد',
  'A payroll or people process error and how you corrected it':
    'خطأ في الرواتب أو في عملية أفراد وكيف صحّحته',
  'Automating a manual process you inherited':
    'أتمتة عملية يدوية ورثتها',
  'Handling a data request with conflicting definitions':
    'التعامل مع طلب بيانات بتعريفات متعارضة',
  'A privacy decision you had to make':
    'قرار خصوصية اضطررت لاتخاذه',
  'Run an onboarding or payroll process with real ownership':
    'أدر عملية تهيئة أو رواتب بمسؤولية حقيقية',
  'Own a people report and make it accurate':
    'تولَّ تقرير أفراد واجعله دقيقاً',
  'Own core people processes end to end':
    'تولَّ عمليات الأفراد الأساسية من طرف إلى طرف',
  'Automate and document the operational backbone':
    'أتمت العمود التشغيلي ووثّقه',
  'Own the people systems strategy and data model':
    'تولَّ استراتيجية أنظمة الأفراد ونموذج بياناتها',
  'Lead the people operations function and its controls':
    'قُد وظيفة عمليات الأفراد وضوابطها',
  // --- HR analytics, healthcare and education, below the fold -----------
  'Build people dashboards on headcount, attrition, engagement and performance':
    'يبني لوحات معلومات للأفراد عن الأعداد والتسرّب والاندماج والأداء',
  'Run workforce and attrition analysis with clear, honest conclusions':
    'يجري تحليلاً للقوى العاملة والتسرّب بنتائج واضحة وصادقة',
  'Measure the impact of people programmes and report it properly':
    'يقيس أثر برامج الأفراد ويقدّم تقريراً عنها كما ينبغي',
  'Validate people data quality and reconcile discrepancies':
    'يتحقق من جودة بيانات الأفراد ويطابق الفروق',
  'Translate findings into recommendations leaders will act on':
    'يحوّل النتائج إلى توصيات تتصرف القيادة بناءً عليها',
  'A surprising pattern you found in people data':
    'نمط مفاجئ كشفته في بيانات الأفراد',
  'How you handle sensitive data in a dashboard':
    'كيف تتعامل مع البيانات الحساسة في لوحة معلومات',
  'An analysis where the numbers disagreed with the narrative':
    'تحليل خالفت فيه الأرقام الرواية المتداولة',
  'Connecting a people metric to a business outcome':
    'ربط مقياس أفراد بنتيجة عمل',
  'Build a people report that a leader actually uses':
    'ابنِ تقرير أفراد يستخدمه قائد فعلاً',
  'Learn SQL against the HR systems and publish a finding':
    'تعلّم SQL على أنظمة الموارد البشرية وانشر نتيجة',
  'Own the core people reporting for the business':
    'تولَّ التقارير الأساسية للأفراد في الشركة',
  'Run attrition and workforce analysis that drives action':
    'أجرِ تحليلاً للتسرّب والقوى العاملة يدفع إلى التحرك',
  'Own the people data model and governance':
    'تولَّ نموذج بيانات الأفراد وحوكمتها',
  'Set the people insight strategy across the organisation':
    'ضع استراتيجية قراءة الأفراد على مستوى المؤسسة',
  'Assess patient condition, record observations and escalate clinical concerns':
    'يقيّم حالة المريض ويسجّل الملاحظات ويصعّد المخاوف السريرية',
  'Administer medications, treatments and care according to clinical guidelines':
    'يعطي الأدوية والعلاجات والرعاية وفق الأدلة السريرية',
  'Educate patients and families about medication, recovery and self-care':
    'يعلّم المرضى وعائلاتهم عن الدواء والتعافي والعناية الذاتية',
  'Maintain accurate, complete and confidential clinical documentation':
    'يحافظ على توثيق سريري دقيق وكامل وسري',
  'Work as part of a multidisciplinary team and coordinate safe discharge':
    'يعمل ضمن فريق متعدد التخصصات وينسّق خروجاً آمناً',
  'A deteriorating patient you escalated and what happened next':
    'مريض تدهورت حالته فصعّدت الأمر وما حدث بعدها',
  'Prioritising care when it is clearly not enough':
    'ترتيب أولويات الرعاية حين لا تكفي بوضوح',
  'A medication error or near miss and what you changed':
    'خطأ دوائي أو حادثة كادت تقع وما غيّرته',
  'Communicating bad news to a family with empathy and clarity':
    'إبلاغ عائلة بخبر سيئ بتعاطف ووضوح',
  'Complete an accredited nursing programme and register':
    'أكمل برنامج تمريض معتمداً وسجّل',
  'Work in a clinical setting and build your portfolio':
    'اعمل في بيئة سريرية وابنِ ملف أعمالك',
  'Take charge of a shift or a case load':
    'تولَّ مسؤولية وردية أو مجموعة حالات',
  'Lead a quality improvement project on your unit':
    'قُد مشروع تحسين جودة في وحدتك',
  'Advance into advanced practice or nurse management':
    'تقدّم إلى ممارسة متقدمة أو إدارة تمريض',
  'Lead service design for a pathway of care':
    'قُد تصميم الخدمة لمسار رعاية',
  'Prepare patients for consultations and carry out basic clinical measurements':
    'يهيّئ المرضى للاستشارات ويجري القياسات السريرية الأساسية',
  'Administer treatments and support clinicians during procedures':
    'يعطي العلاجات ويدعم الأطباء أثناء الإجراءات',
  'Keep accurate, complete and confidential medical records':
    'يحافظ على سجلات طبية دقيقة وكاملة وسرية',
  'Manage appointments, referrals and patient communication':
    'يدير المواعيد والإحالات والتواصل مع المرضى',
  'Ensure equipment, supplies and infection control standards are maintained':
    'يضمن صيانة المعدات والمستلزمات ومعايير مكافحة العدوى',
  'A time you noticed something clinically important and escalated it':
    'مرة لاحظت أمراً سريرياً مهماً وصعّدته',
  'Handling a distressed patient in a waiting room':
    'التعامل مع مريض منزعج في غرفة الانتظار',
  'Keeping records accurate when a clinician is busy':
    'الحفاظ على دقة السجلات حين يكون الطبيب مشغولاً',
  'A moment where you had to prioritise tasks under pressure':
    'لحظة اضطررت فيها لترتيب أولويات المهام تحت الضغط',
  'Complete an accredited medical assisting programme':
    'أكمل برنامج مساعدة طبية معتمداً',
  'Volunteer or work in a clinic supporting clinical staff':
    'تطوّع أو اعمل في عيادة تدعم الطاقم السريري',
  'Own patient preparation and records for a clinic day':
    'تولَّ تهيئة المرضى وسجلاتهم في يوم عيادة',
  'Support minor procedures with confidence':
    'ادعم الإجراءات الصغيرة بثقة',
  'Become a lead MA or move into clinical or administrative leadership':
    'كن مساعداً طبياً أول أو انتقل إلى قيادة سريرية أو إدارية',
  'Own practice operations and standards':
    'تولَّ عمليات العيادة ومعاييرها',
  'Manage patient scheduling, registration, records and billing administration':
    'يدير جدولة المرضى وتسجيلهم وسجلاتهم وإدارة الفوترة',
  'Coordinate staffing, rosters, supplies and facilities':
    'ينسّق الطواقم والجداول والمستلزمات والمرافق',
  'Maintain accreditation and regulatory compliance documentation':
    'يحافظ على وثائق الاعتماد والامتثال التنظيمي',
  'Support quality improvement and incident reporting processes':
    'يدعم عمليات تحسين الجودة والإبلاغ عن الحوادث',
  'Be the first point of contact for patients and families':
    'يكون أول نقطة تواصل للمرضى وعائلاتهم',
  'A scheduling or capacity problem you solved':
    'مشكلة جدولة أو سعة حللتها',
  'Keeping patient records compliant and confidential':
    'الحفاظ على سجلات المرضى مطابقة وسرية',
  'A complaint from a patient and how you handled it':
    'شكوى من مريض وكيف تعاملت معها',
  'Supporting clinicians while holding administrative standards':
    'دعم الأطباء مع الحفاظ على المعايير الإدارية',
  'Work in a clinic or hospital administration team':
    'اعمل في فريق إدارة عيادة أو مستشفى',
  'Complete a health administration qualification':
    'أكمل مؤهلاً في إدارة الرعاية الصحية',
  'Own the administrative operation of a service':
    'تولَّ العمل الإداري لخدمة',
  'Lead accreditation and quality work':
    'قُد أعمال الاعتماد والجودة',
  'Manage a whole service and its performance':
    'أدر خدمة كاملة وأداءها',
  'Own operational strategy across sites':
    'تولَّ الاستراتيجية التشغيلية عبر المواقع',
  'Receive, process and prepare prescriptions under pharmacist supervision':
    'يستقبل الوصفات ويجهّزها تحت إشراف الصيدلي',
  'Manage stock, expiry, ordering and controlled drug records':
    'يدير المخزون وتواريخ الانتهاء والطلبات وسجلات الأدوية المراقبة',
  'Advise patients on how to take medicines and support counselling':
    'ينصح المرضى بكيفية تناول الأدوية ويدعم الإرشاد',
  'Operate the dispensary accurately and within legal requirements':
    'يشغّل صرف الأدوية بدقة وضمن المتطلبات القانونية',
  'Maintain records for audit and regulatory inspection':
    'يحافظ على السجلات للتدقيق والتفتيش التنظيمي',
  'A prescription or medication error you caught':
    'خطأ في وصفة أو دواء اكتشفته',
  'Counselling a patient who did not understand their medicine':
    'إرشاد مريض لم يفهم دواءه',
  'Managing controlled drug records accurately':
    'إدارة سجلات الأدوية المراقبة بدقة',
  'Handling a difficult interaction at the counter':
    'التعامل مع موقف صعب عند الشبّاك',
  'Complete a pharmacy technician qualification and register':
    'أكمل مؤهل فني صيدلة وسجّل',
  'Work in a community or hospital pharmacy':
    'اعمل في صيدلية مجتمعية أو مستشفى',
  'Own dispensary workflow and stock accuracy':
    'تولَّ سير عمل الصرف ودقة المخزون',
  'Support specialised services such as vaccination clinics':
    'ادعم خدمات متخصصة مثل عيادات التطعيم',
  'Supervise technicians and own dispensary performance':
    'أشرف على الفنيين وتولَّ أداء الصرف',
  'Move into pharmacy management or the pharmacist pathway':
    'انتقل إلى إدارة الصيدلية أو مسار الصيدلي',
  'Analyse population health, surveillance and outcomes data':
    'يحلّل بيانات صحة السكان والترصد والنتائج',
  'Design and evaluate public health interventions with measurable outcomes':
    'يصمّم تدخّلات صحة عامة بنتائج قابلة للقياس ويقيّمها',
  'Produce risk assessments and briefings for policy audiences':
    'ينتج تقييمات مخاطر وموجزات لجمهور السياسات',
  'Investigate clusters, outbreaks and health inequalities':
    'يحقّق في التجمعات والتفشيات وفوارق الصحة',
  'Translate evidence into guidance that practitioners can use':
    'يحوّل الأدلة إلى إرشادات يستطيع الممارسون استخدامها',
  'An outbreak or cluster you investigated':
    'تفشٍ أو تجمّع حالات حقّقت فيه',
  'Distinguishing correlation from causation in population data':
    'التمييز بين الارتباط والسببية في بيانات السكان',
  'Designing an evaluation for a public health programme':
    'تصميم تقييم لبرنامج صحة عامة',
  'Communicating uncertainty honestly to a policy audience':
    'شرح عدم اليقين بصدق لجمهور سياسات',
  'Complete an MPH or equivalent and take a research assistant role':
    'أكمل ماجستير صحة عامة أو ما يعادله واعمل مساعد بحث',
  'Work in surveillance or health protection with a local team':
    'اعمل في الترصد أو الحماية الصحية مع فريق محلي',
  'Own a surveillance area and its reporting':
    'تولَّ مجال ترصد وتقاريره',
  'Lead outbreak investigations and programme evaluations':
    'قُد تحقيقات التفشيات وتقييمات البرامج',
  'Set public health strategy and commission evidence':
    'ضع استراتيجية الصحة العامة واطلب الأدلة',
  'Lead a public health team and its partnerships':
    'قُد فريق صحة عامة وشراكاته',
  'Plan and deliver sequenced lessons matched to curriculum and learner needs':
    'يخطّط دروساً متسلسلة تناسب المنهج واحتياجات المتعلّمين ويقدّمها',
  'Assess learner progress and adjust teaching accordingly':
    'يقيّم تقدم المتعلّمين ويعدّل التدريس بناءً عليه',
  'Create an inclusive, safe classroom where every learner can participate':
    'يهيّئ صفاً آمناً وشاملاً يشارك فيه كل متعلّم',
  'Communicate with families and colleagues about learner progress':
    'يتواصل مع الأسر والزملاء بشأن تقدم المتعلّمين',
  'Manage behaviour constructively and protect learning time':
    'يدير السلوك بشكل بنّاء ويحمي وقت التعلّم',
  'A lesson you planned and how you knew it worked':
    'درس خطّطت له وكيف عرفت أنه نجح',
  'A learner who was struggling and what you changed':
    'متعلّم كان يتعثّر وما غيّرته',
  'Managing behaviour while keeping the relationship positive':
    'إدارة السلوك مع الحفاظ على علاقة إيجابية',
  'How you would teach a mixed-ability group':
    'كيف تدرّس مجموعة متفاوتة القدرات',
  'Complete a teaching qualification and gain your registration':
    'أكمل مؤهلاً تعليمياً واحصل على تسجيلك',
  'Teach as a classroom assistant while completing training':
    'درّس كمساعد صف أثناء إكمال التدريب',
  'Own a subject or key stage with cross-curricular coordination':
    'تولَّ مادة أو مرحلة مع تنسيق بين المواد',
  'Mentor new teachers and lead a department':
    'وجّه المعلمين الجدد وقُد قسماً',
  'Hold whole-school responsibility for a priority area':
    'تحمّل مسؤولية مدرسية كاملة لمجال ذي أولوية',
  'Lead teaching and learning across the school':
    'قُد التدريس والتعلّم في المدرسة كلها',
  // --- Education and legal, below the fold ------------------------------
  'Teach a specialist subject at Key Stage 3, 4 and 5 with depth':
    'يدرّس مادة تخصصية في المراحل 3 و4 و5 بعمق',
  'Prepare students for external qualifications and track their progress':
    'يجهّز الطلاب للامتحانات الخارجية ويتابع تقدمهم',
  'Use assessment data to target support where it is most needed':
    'يستخدم بيانات التقييم لتوجيه الدعم حيث تشتد الحاجة',
  'Build classroom routines that keep students accountable for their learning':
    'يبني روتيناً صفياً يجعل الطلاب مسؤولين عن تعلّمهم',
  'Contribute to pastoral care and the wider life of the school':
    'يساهم في الرعاية التربوية وفي حياة المدرسة الأوسع',
  'Teaching a difficult concept and how you checked understanding':
    'تدريس مفهوم صعب وكيف تحققت من فهم الطلاب',
  'A student whose progress stalled and what you did':
    'طالب توقف تقدمه وما فعلته',
  'Preparing a class for a high-stakes assessment':
    'تهيئة صف لامتحان مصيري',
  'Balancing pace and depth in a lesson':
    'الموازنة بين السرعة والعمق في الحصة',
  'Complete a PGCE in your subject and register':
    'أكمل مؤهل PGCE في مادتك وسجّل',
  'Gain classroom experience as a teaching assistant':
    'اكتسب خبرة صفية كمساعد معلّم',
  'Lead your subject department and its resources':
    'قُد قسم مادتك وموارده',
  'Mentor new teachers and track cohort outcomes':
    'وجّه المعلمين الجدد وتابع نتائج الدفعات',
  'Lead whole-school curriculum or pastoral strategy':
    'قُد استراتيجية المنهج أو الرعاية على مستوى المدرسة',
  'Move into senior leadership or inspection':
    'انتقل إلى القيادة العليا أو التفتيش',
  'Assess individual learning needs and design targeted provision':
    'يقيّم احتياجات التعلّم الفردية ويصمّم تدخلاً موجهاً',
  'Deliver adapted and personalised teaching alongside the class teacher':
    'يقدّم تدريساً مكيّفاً ومخصّصاً إلى جانب معلّم الصف',
  'Run and review individual education plans with families and professionals':
    'يضع خطط التعليم الفردية ويراجعها مع الأسر والمختصين',
  'Build inclusive practice that benefits the whole class':
    'يبني ممارسة شاملة تفيد الصف كله',
  'Track progress against outcomes and adjust provision accordingly':
    'يتابع التقدم مقابل النتائج ويعدّل التدخل وفقاً لذلك',
  'Adapting a lesson for a specific learner and measuring the effect':
    'تكييف حصة لمتعلّم بعينه وقياس الأثر',
  'Writing an individual education plan you are proud of':
    'كتابة خطة تعليم فردية تفتخر بها',
  'Working with families and external professionals under pressure':
    'العمل مع الأسر والمختصين الخارجيين تحت الضغط',
  'Behaviour that stems from unmet need rather than defiance':
    'سلوك ينبع من حاجة لم تُلبَّ لا من عناد',
  'Complete a teaching qualification and specialise in SEN':
    'أكمل مؤهلاً تعليمياً وتخصص في الاحتياجات الخاصة',
  'Support learners with additional needs in a classroom setting':
    'ادعم متعلّمين من ذوي احتياجات إضافية داخل الصف',
  'Hold a SENCO portfolio and coordinate provision':
    'تولَّ ملف تنسيق الاحتياجات الخاصة ونسّق التدخل',
  'Train colleagues on inclusive practice':
    'درّب الزملاء على الممارسة الشاملة',
  'Lead inclusion strategy across the school':
    'قُد استراتيجية الشمول في المدرسة',
  'Advise on accessibility and SEND compliance':
    'انصح في الوصول والامتثال لمتطلبات الاحتياجات الخاصة',
  'Map the learning journey and sequence content so concepts build on each other':
    'يرسم رحلة التعلّم ويرتّب المحتوى ليبني كل مفهوم على ما قبله',
  'Write learning objectives, activities and assessment that match them':
    'يكتب أهداف التعلّم وأنشطتها وتقييمها المطابق لها',
  'Align curriculum to standards, qualifications and accreditation requirements':
    'يوائم المنهج مع المعايير والمؤهلات ومتطلبات الاعتماد',
  'Review and refine materials with subject experts and learners':
    'يراجع المواد ويحسّنها مع خبراء المادة والمتعلمين',
  'Evaluate outcomes and revise the curriculum accordingly':
    'يقيّم النتائج ويعدّل المنهج بناءً عليها',
  'Sequencing a difficult topic so it builds logically':
    'ترتيب موضوع صعب ليبني منطقياً',
  'Designing assessment that genuinely matches the objective':
    'تصميم تقييم يطابق الهدف فعلاً',
  'Reworking a course that was failing learners':
    'إعادة بناء مقرر كان يفشل متعلميه',
  'Aligning a programme to an external standard':
    'مواءمة برنامج مع معيار خارجي',
  'Design and pilot a short course and measure whether it worked':
    'صمّم مقرراً قصيراً وجرّبه وقس إن كان نجح',
  'Build subject knowledge alongside curriculum skills':
    'ابنِ معرفتك بالمادة إلى جانب مهارات المناهج',
  'Own a curriculum area and its accreditation':
    'تولَّ مجال منهج واعتماده',
  'Review and improve other designers’ work':
    'راجع عمل مصممين آخرين وحسّنه',
  'Set curriculum strategy across a portfolio':
    'ضع استراتيجية المناهج لمحفظة برامج',
  'Lead qualification and accreditation teams':
    'قُد فرق المؤهلات والاعتماد',
  'Deliver training sessions that are practical, engaging and job-relevant':
    'يقدّم جلسات تدريب عملية وجاذبة ومرتبطة بالعمل',
  'Adapt content to different audiences and delivery modes':
    'يكيّف المحتوى لجمهور وأساليب تقديم مختلفة',
  'Assess learner confidence and adjust delivery accordingly':
    'يقيّم ثقة المتدربين ويعدّل التقديم بناءً عليها',
  'Maintain training materials and keep them current':
    'يحافظ على مواد التدريب ويحدّثها',
  'Report on completion, confidence and application of training':
    'يقدّم تقارير عن إتمام التدريب والثقة وتطبيقه في العمل',
  'A session that did not go to plan and how you recovered':
    'جلسة لم تسر كما خُطط وكيف استعدت السيطرة',
  'Facilitating for a room with very different experience levels':
    'تيسير جلسة لمستويات خبرة شديدة التباين',
  'Handling a dominant participant':
    'التعامل مع مشارك يستحوذ على الجلسة',
  'Measuring whether training changed anything':
    'قياس إن كان التدريب غيّر شيئاً',
  'Deliver a workshop for a real audience and gather feedback':
    'قدّم ورشة لجمهور حقيقي واجمع الملاحظات',
  'Support a trainer and learn the craft':
    'ادعم مدرباً وتعلّم المهنة',
  'Own a training programme and its participant outcomes':
    'تولَّ برنامج تدريب ونتائج متدربيه',
  'Design and deliver new programmes from scratch':
    'صمّم برامج جديدة من الصفر وقدّمها',
  'Lead the training strategy and the team delivering it':
    'قُد استراتيجية التدريب والفريق المنفّذ',
  'Coach leaders to develop their own people':
    'درّب القادة على تطوير فرقهم',
  'Prepare and file court and client documents accurately and on time':
    'يجهّز مستندات المحاكم والعملاء ويقدّمها بدقة وفي وقتها',
  'Organise case files, bundles and document versions':
    'ينظّم ملفات القضايا والحزم وإصدارات المستندات',
  'Conduct preliminary research and compile precedents for the supervising lawyer':
    'يجري بحثاً أولياً ويجمع السوابق للمحامي المشرف',
  'Manage diaries, correspondence and client communication logistics':
    'يدير المواعيد والمراسلات وتنسيق التواصل مع العملاء',
  'Maintain matter records and confidentiality at all times':
    'يحافظ على سجلات الملفات والسرية في كل وقت',
  'Handling a deadline that was about to be missed':
    'التعامل مع موعد كان على وشك الفوات',
  'Organising a large document set for a hearing':
    'تنظيم مجموعة مستندات كبيرة لجلسة',
  'A confidentiality situation where you had to say no':
    'موقف سرية اضطررت فيه للرفض',
  'Working under pressure when several matters compete for attention':
    'العمل تحت الضغط حين تتنافس عدة ملفات على انتباهك',
  'Work in a law firm, legal department or court support':
    'اعمل في مكتب محاماة أو إدارة قانونية أو دعم محاكم',
  'Complete a paralegal qualification':
    'أكمل مؤهلاً كمساعد قانوني',
  'Own document and matter administration independently':
    'تولَّ إدارة المستندات والملفات باستقلال',
  'Support a lawyer with research and case preparation':
    'ادعم محامياً في البحث وتحضير القضية',
  'Run a busy lawyer’s caseload administration':
    'أدر أعمال مكتب محامٍ مزدحم',
  'Take on paralegal case-work responsibilities':
    'تحمّل مسؤوليات أعمال القضايا كمساعد قانوني مؤهل',
  'Draft and prepare case documents, bundles and court papers':
    'يصوغ مستندات القضايا والحزم وأوراق المحكمة ويجهّزها',
  'Run legal research and prepare precedents and evidence summaries':
    'يجري البحث القانوني ويجهّز السوابق وملخصات الأدلة',
  'Manage matter administration, deadlines and client communication':
    'يدير إدارة الملفات والمواعيد والتواصل مع العملاء',
  'Support discovery, due diligence and transaction work':
    'يدعم الإفصاح والفحص النافي للجهالة وأعمال الصفقات',
  'Maintain matter files and ensure disclosure obligations are met':
    'يحافظ على ملفات القضايا ويضمن الوفاء بالتزامات الإفصاح',
  'A deadline you missed and how you recovered':
    'موعد فوّته وكيف عالجته',
  'Researching a point of law you had never encountered':
    'البحث في مسألة قانونية لم تصادفها قبل',
  'Working under a lawyer whose instructions were unclear':
    'العمل تحت محامٍ كانت تعليماته غير واضحة',
  'A discovery disclosure issue you identified':
    'مشكلة إفصاح في مرحلة الاستكشاف كشفتها',
  'Complete a paralegal qualification and join a legal team':
    'أكمل مؤهلاً كمساعد قانوني وانضم لفريق قانوني',
  'Start as a legal assistant and specialise':
    'ابدأ كمساعد قانوني وتخصص',
  'Own matters independently under supervision':
    'تولَّ ملفات باستقلال تحت الإشراف',
  'Lead specific case work such as discovery or due diligence':
    'قُد أعمال قضايا محددة مثل الاستكشاف أو الفحص النافي للجهالة',
  'Manage matter workflows across a team':
    'أدر سير عمل الملفات عبر فريق',
  'Move into legal operations or training':
    'انتقل إلى عمليات القانون أو التدريب',
  // --- Legal and engineering, below the fold ----------------------------
  'Draft and negotiate customer, supplier and partner agreements':
    'يصوغ اتفاقات العملاء والمورّدين والشركاء ويتفاوض عليها',
  'Assess risk, liability and commercial terms with the business':
    'يقيّم المخاطر والمسؤولية والشروط التجارية مع العمل',
  'Manage the contract lifecycle: templates, approvals, signatures and renewal':
    'يدير دورة حياة العقد: القوالب والموافقات والتوقيعات والتجديد',
  'Maintain clause libraries and guidance for commonly used terms':
    'يحافظ على مكتبة بنود وإرشادات للشروط الشائعة',
  'Track obligations and deadlines inside signed contracts':
    'يتابع الالتزامات والمواعيد داخل العقود الموقّعة',
  'A clause you pushed back on and why':
    'بند اعترضت عليه ولماذا',
  'Turning a paper contract process into a system':
    'تحويل عملية عقود ورقية إلى نظام',
  'Balancing legal risk against commercial urgency':
    'الموازنة بين المخاطر القانونية والحاجة التجارية العاجلة',
  'A missed obligation and how you caught it':
    'التزام فات وكيف اكتشفته',
  'Support contract drafting and administration in a legal or procurement team':
    'ادعم صياغة العقود وإدارتها في فريق قانوني أو مشتريات',
  'Complete a contract management qualification':
    'أكمل مؤهلاً في إدارة العقود',
  'Own contract types end to end including negotiation':
    'تولَّ أنواع عقود من طرف إلى طرف بما فيها التفاوض',
  'Improve templates and shorten turnaround times':
    'حسّن القوالب وقصّر زمن الإنجاز',
  'Own the contract lifecycle model and the risk it manages':
    'تولَّ نموذج دورة حياة العقد والمخاطر التي يديرها',
  'Lead commercial legal operations':
    'قُد عمليات القانون التجاري',
  'Map the regulations that apply and assess where the organisation stands':
    'يرسم خريطة الأنظمة المنطبقة ويقيّم وضع المؤسسة تجاهها',
  'Design and test controls against those requirements':
    'يصمّم الضوابط مقابل تلك المتطلبات ويختبرها',
  'Monitor compliance, investigate gaps and drive remediation':
    'يراقب الامتثال ويحقّق في الفجوات ويدفع إلى المعالجة',
  'Prepare evidence and reports for regulators and internal audit':
    'يجهّز الأدلة والتقارير للجهات التنظيمية والتدقيق الداخلي',
  'Train teams on the obligations that affect their work':
    'يدرّب الفرق على الالتزامات التي تخص عملها',
  'A regulation you translated into practical controls':
    'نظام ترجمته إلى ضوابط عملية',
  'A gap you found that others had missed':
    'فجوة كشفتها ولم يلحظها غيرك',
  'Balancing remediation speed against thoroughness':
    'الموازنة بين سرعة المعالجة وشمولها',
  'Working with a regulator directly':
    'العمل مباشرة مع جهة تنظيمية',
  'Support compliance testing in an assurance or audit team':
    'ادعم اختبار الامتثال في فريق ضمان أو تدقيق',
  'Complete a compliance or audit qualification':
    'أكمل مؤهلاً في الامتثال أو التدقيق',
  'Own a regulatory area and its control testing':
    'تولَّ مجالاً تنظيمياً واختبار ضوابطه',
  'Build and run remediation plans':
    'ابنِ خطط معالجة وأدرها',
  'Own the compliance framework and the regulator relationship':
    'تولَّ إطار الامتثال والعلاقة مع الجهة التنظيمية',
  'Lead the compliance and ethics function':
    'قُد وظيفة الامتثال والأخلاقيات',
  'Design mechanical components, assemblies and systems against requirements':
    'يصمّم المكوّنات والتجميعات والأنظمة الميكانيكية وفق المتطلبات',
  'Create technical drawings, models and specifications for manufacture':
    'ينشئ الرسومات الفنية والنماذج والمواصفات للتصنيع',
  'Perform calculations, simulations and tolerance and stress analysis':
    'يجري الحسابات والمحاكاة وتحليل التفاوتات والإجهادات',
  'Run and interpret design verification, testing and validation':
    'ينفّذ التحقق من التصميم واختباره وإقراره ويفسّر النتائج',
  'Work with manufacturing, suppliers and other engineers to resolve issues':
    'يعمل مع التصنيع والمورّدين والمهندسين الآخرين لحل المشكلات',
  'A design trade-off between cost, weight and performance':
    'مقايضة في التصميم بين التكلفة والوزن والأداء',
  'How you chose material and manufacturing process':
    'كيف اخترت المادة وعملية التصنيع',
  'Reading a technical drawing and spotting an error':
    'قراءة رسم فني وكشف خطأ فيه',
  'A design failure and what you changed in the process':
    'فشل في تصميم وما غيّرته في العملية',
  'Complete an accredited mechanical engineering degree':
    'أكمل شهادة هندسة ميكانيكية معتمدة',
  'Build or design something physical and document the process':
    'ابنِ أو صمّم شيئاً مادياً ووثّق العملية',
  'Own a product or subsystem through to production':
    'تولَّ منتجاً أو نظاماً فرعياً حتى الإنتاج',
  'Lead a design review and verification programme':
    'قُد مراجعة تصميم وبرنامج تحقق',
  'Set technical direction for a product portfolio':
    'ضع الاتجاه التقني لمحفظة منتجات',
  'Lead multi-disciplinary engineering programmes':
    'قُد برامج هندسية متعددة التخصصات',
  'Design structures and infrastructure to code and to safe working limits':
    'يصمّم المنشآت والبنية التحتية وفق الكود وحدود التشغيل الآمنة',
  'Prepare drawings, specifications and calculations for construction':
    'يجهّز الرسومات والمواصفات والحسابات للتنفيذ',
  'Review site work for compliance with design and safety requirements':
    'يراجع العمل في الموقع لمطابقته متطلبات التصميم والسلامة',
  'Manage technical risk through inspections, testing and design review':
    'يدير المخاطر التقنية بالتفتيش والاختبار ومراجعة التصميم',
  'Coordinate with clients, contractors and statutory authorities':
    'ينسّق مع العملاء والمقاولين والجهات الرسمية',
  'Reading a code and applying it to a design decision':
    'قراءة كود وتطبيقه على قرار تصميمي',
  'A site issue that required a design change':
    'مشكلة موقع استلزمت تغييراً في التصميم',
  'How you managed safety on a live site':
    'كيف أدرت السلامة في موقع قائم',
  'A design where cost and compliance pulled in different directions':
    'تصميم تعارضت فيه التكلفة مع الامتثال',
  'Complete an accredited civil engineering degree':
    'أكمل شهادة هندسة مدنية معتمدة',
  'Work on site or in a design office and learn both sides':
    'اعمل في الموقع أو في مكتب تصميم وتعلّم الجانبين',
  'Own a structure or package through detailed design':
    'تولَّ منشأ أو حزمة أعمال حتى التصميم التفصيلي',
  'Lead technical coordination on site':
    'قُد التنسيق التقني في الموقع',
  'Lead design of major infrastructure':
    'قُد تصميم بنية تحتية كبرى',
  'Set technical standards and mentor engineers':
    'ضع المعايير التقنية ووجّه المهندسين',
  'Design electrical systems, schematics and control strategies':
    'يصمّم الأنظمة الكهربائية والمخططات واستراتيجيات التحكم',
  'Specify equipment, protection and distribution for safety and reliability':
    'يحدّد المعدات والحماية والتوزيع لتحقيق السلامة والموثوقية',
  'Commission and test systems against design and regulatory requirements':
    'يشغّل الأنظمة ويختبرها مقابل متطلبات التصميم واللوائح',
  'Troubleshoot faults and lead root cause investigations':
    'يعالج الأعطال ويقود تحقيقات السبب الجذري',
  'Ensure compliance with electrical safety standards and codes':
    'يضمن الامتثال لمعايير وأكواد السلامة الكهربائية',
  'Calculating and sizing a protective device':
    'حساب جهاز حماية وتحديد مقاسه',
  'A control loop that oscillated and how you fixed it':
    'حلقة تحكم تذبذبت وكيف أصلحتها',
  'Electrical safety practice on a live site':
    'ممارسة السلامة الكهربائية في موقع قائم',
  'Designing for maintainability rather than only for cost':
    'التصميم بحيث يسهل صيانته، لا بأقل تكلفة فقط',
  'Complete an accredited electrical engineering degree':
    'أكمل شهادة هندسة كهربائية معتمدة',
  'Work in maintenance or design on electrical systems':
    'اعمل في الصيانة أو التصميم للأنظمة الكهربائية',
  'Own a system design through commissioning':
    'تولَّ تصميم نظام حتى التشغيل',
  'Lead a fault investigation and root cause fix':
    'قُد تحقيق عطل وإصلاح سببه الجذري',
  'Lead power or controls strategy across a site':
    'قُد استراتيجية الطاقة أو التحكم في موقع',
  'Set technical standards and lead major projects':
    'ضع المعايير التقنية وقُد مشاريع كبرى',
  // --- Manufacturing, quality and architecture, below the fold ----------
  'Design and improve manufacturing processes for cost, quality and throughput':
    'يصمّم عمليات التصنيع ويحسّنها من حيث التكلفة والجودة والإنتاجية',
  'Plan and run production trials and capability studies':
    'يخطّط لتجارب الإنتاج ودراسات القدرة وينفّذها',
  'Select and implement tooling, fixtures and equipment':
    'يختار الأدوات والتثبيتات والمعدات وينفّذها',
  'Reduce waste, downtime and defects with root cause analysis':
    'يقلّل الهدر والتوقف والعيوب بتحليل السبب الجذري',
  'Document and standardise processes for repeatability and training':
    'يوثّق العمليات ويوحّدها لقابلية التكرار والتدريب',
  'A process you improved and how you proved it worked':
    'عملية حسّنتها وكيف أثبتت نجاحها',
  'Root cause analysis on a recurring defect':
    'تحليل السبب الجذري لعيب متكرر',
  'Balancing line speed against changeover cost':
    'الموازنة بين سرعة الخط وتكلفة التغيير',
  'Working with operators to implement a process change':
    'العمل مع المشغّلين لتنفيذ تغيير في العملية',
  'Work on a production line and lead a small improvement':
    'اعمل على خط إنتاج وقُد تحسيناً صغيراً',
  'Complete a Lean Six Sigma Green Belt and apply it to a live process':
    'أكمل حزام Lean Six Sigma الأخضر وطبّقه على عملية قائمة',
  'Own a production process and its capability':
    'تولَّ عملية إنتاج وقدرتها',
  'Lead cross-functional improvement projects':
    'قُد مشاريع تحسين بين فرق متعددة',
  'Set process strategy across plants':
    'ضع استراتيجية العمليات عبر المصانع',
  'Lead operations and engineering programmes':
    'قُد برامج التشغيل والهندسة',
  'Define quality requirements and translate them into test plans':
    'يحدّد متطلبات الجودة ويحوّلها إلى خطط اختبار',
  'Design and execute validation, inspection and capability testing':
    'يصمّم التحقق والتفتيش واختبار القدرة وينفّذها',
  'Investigate non-conformances and lead corrective and preventive action':
    'يحقّق في حالات عدم المطابقة ويقود الإجراءات التصحيحية والوقائية',
  'Maintain the quality management system and its records':
    'يحافظ على نظام إدارة الجودة وسجلاته',
  'Work with design and manufacturing so quality is designed in, not inspected in':
    'يعمل مع التصميم والتصنيع لتكون الجودة في التصميم لا في التفتيش',
  'A defect that escaped to the customer and what changed afterwards':
    'عيب وصل إلى العميل وما تغيّر بعده',
  'Distinguishing a root cause from a symptom':
    'التمييز بين السبب الجذري والعرض',
  'Pushing back on a schedule that skipped testing':
    'الاعتراض على جدول تجاوز الاختبار',
  'Writing a corrective action that actually prevents recurrence':
    'كتابة إجراء تصحيحي يمنع التكرار فعلاً',
  'Work in quality inspection or test and learn the standards':
    'اعمل في تفتيش الجودة أو الاختبار وتعلّم المعايير',
  'Complete a Green Belt and lead a small improvement':
    'أكمل حزاماً أخضر وقُد تحسيناً صغيراً',
  'Own a product or process quality plan':
    'تولَّ خطة جودة لمنتج أو عملية',
  'Lead internal audits and CAPA investigations':
    'قُد التدقيق الداخلي وتحقيقات الإجراءات التصحيحية والوقائية',
  'Set the quality strategy across the organisation':
    'ضع استراتيجية الجودة على مستوى المؤسسة',
  'Lead quality and certification across multiple sites':
    'قُد الجودة والاعتماد عبر مواقع متعددة',
  'Develop design concepts from brief, budget and site constraints':
    'يطوّر أفكار التصميم من الموجز والميزانية وقيود الموقع',
  'Produce architectural drawings, specifications and technical details':
    'ينتج الرسومات المعمارية والمواصفات والتفاصيل التقنية',
  'Coordinate with engineers, consultants and contractors on the design':
    'ينسّق مع المهندسين والاستشاريين والمقاولين في التصميم',
  'Manage the design through planning, construction and handover':
    'يدير التصميم عبر التخطيط والتنفيذ والتسليم',
  'Ensure regulatory, accessibility and safety requirements are satisfied':
    'يضمن تلبية المتطلبات التنظيمية ومتطلبات الوصول والسلامة',
  'A design you had to change because of a constraint':
    'تصميم اضطررت لتغييره بسبب قيد',
  'How you balance aesthetics, budget, carbon and buildability':
    'كيف توازن بين الجمال والميزانية والكربون وقابلية التنفيذ',
  'Working with a client who wants the impossible':
    'العمل مع عميل يريد المستحيل',
  'A construction problem and how you resolved it on site':
    'مشكلة تنفيذ وكيف حللتها في الموقع',
  'Complete an accredited architecture programme and complete the professional qualification':
    'أكمل برنامج هندسة معمارية معتمداً ثم التأهيل المهني',
  'Work in a practice and build a portfolio of built work':
    'اعمل في مكتب معماري وابنِ ملف أعمال من مشاريع منفّذة',
  'Lead a project through detailed design and planning':
    'قُد مشروعاً عبر التصميم التفصيلي والتخطيط',
  'Own technical detailing and quality of output':
    'تولَّ التفاصيل التقنية وجودة المخرجات',
  'Lead a portfolio and win work':
    'قُد محفظة مشاريع واكسب أعمالاً جديدة',
  'Set design direction across the practice':
    'ضع الاتجاه التصميمي للمكتب كله',
  // --- Bookkeeping and audit, below the fold ----------------------------
  'Record income, expenditure and payroll in the ledger accurately':
    'يسجّل الإيرادات والمصروفات والرواتب في الدفتر بدقة',
  'Reconcile bank, card and cash accounts regularly':
    'يطابق حسابات البنك والبطاقات والنقد بانتظام',
  'Process invoices, receipts and payments on time':
    'يعالج الفواتير والإيصالات والمدفوعات في وقتها',
  'Support the year-end accounts and tax deadlines':
    'يدعم حسابات نهاية السنة ومواعيد الضرائب',
  'Keep source documents filed and audit-ready':
    'يحفظ المستندات الأصلية مرتبة وجاهزة للتدقيق',
  'A bank reconciliation that did not balance':
    'مطابقة بنكية لم تتوازن',
  'How you would spot a duplicate payment':
    'كيف تكتشف دفعة مكررة',
  'Keeping records when the owner wants a change you cannot support':
    'الحفاظ على السجلات حين يطلب المالك تغييراً لا يمكنك تبريره',
  'Month-end routine you would design from scratch':
    'روتين إقفال الشهر الذي ستصممه من الصفر',
  'Support a small business with its accounts':
    'ادعم عملاً صغيراً في حساباته',
  'Complete a bookkeeping qualification and work in practice':
    'أكمل مؤهلاً في مسك الدفاتر واعمل في الممارسة',
  'Own a full set of books and the month-end routine':
    'تولَّ مجموعة دفاتر كاملة وروتين إقفال الشهر',
  'Support the year-end accounts and tax filings':
    'ادعم حسابات نهاية السنة والإقرارات الضريبية',
  'Manage a portfolio of client accounts':
    'أدر محفظة حسابات عملاء',
  'Move into advisory and account preparation':
    'انتقل إلى الاستشارة وإعداد الحسابات',
  'Prepare and update audit working papers to a reviewable standard':
    'يجهّز أوراق عمل التدقيق ويحدّثها بمستوى قابل للمراجعة',
  'Test transactions and controls against the audit plan':
    'يختبر المعاملات والضوابط وفق خطة التدقيق',
  'Gather corroborating evidence and follow up on queries':
    'يجمع الأدلة المؤيدة ويتابع الاستفسارات',
  'Support risk assessment and interim audit testing':
    'يدعم تقييم المخاطر واختبار التدقيق المرحلي',
  'Keep the audit file organised and complete throughout the engagement':
    'يحافظ على ملف التدقيق منظماً وكاملاً طوال المهمة',
  'A discrepancy you found during testing':
    'فرق اكتشفته أثناء الاختبار',
  'Evidence that was hard to obtain and how you handled it':
    'دليل كان صعب الحصول عليه وكيف تعاملت معه',
  'Working under a tight audit deadline':
    'العمل تحت موعد تدقيق ضاغط',
  'A control you tested that did not operate as described':
    'ضابط اختبرته ولم يعمل كما هو موصوف',
  'Join an audit firm or the finance team of a business':
    'انضم لمكتب تدقيق أو فريق مالية في شركة',
  'Complete a professional accounting qualification':
    'أكمل مؤهلاً محاسبياً مهنياً',
  'Own testing on an audit area and its working papers':
    'تولَّ الاختبار في مجال تدقيق وأوراق عمله',
  'Plan and review junior work':
    'خطّط لعمل الفريق الأصغر وراجعه',
  'Lead an audit engagement and its team':
    'قُد مهمة تدقيق وفريقها',
  'Own the quality and methodology of the practice':
    'تولَّ جودة الممارسة ومنهجيتها',
  // --- Product and marketing, below the fold ----------------------------
  'Synthesize user research, data insights, and market trends into product roadmaps':
    'يجمع بحث المستخدمين ورؤى البيانات واتجاهات السوق في خرائط منتج',
  'Author crisp Product Requirement Documents (PRDs) and user stories with acceptance criteria':
    'يكتب وثائق متطلبات منتج (PRD) واضحة وقصص مستخدم بمعايير قبول',
  'Prioritize delivery sprints balancing customer value, technical debt, and business goals':
    'يرتّب أولويات دورات التسليم موازناً بين قيمة العميل والدين التقني وأهداف العمل',
  'Define, monitor, and report on core product engagement and retention KPIs':
    'يحدّد مؤشرات الاندماج والاحتفاظ الأساسية ويتابعها ويقدّم تقارير عنها',
  'Align executive stakeholders, sales, marketing, and customer support for go-to-market':
    'يوائم الإدارة التنفيذية والمبيعات والتسويق ودعم العملاء للإطلاق إلى السوق',
  'Product design sense: critique an existing product and propose improvements':
    'حسّ تصميم المنتج: نقد منتج قائم واقتراح تحسينات',
  'Prioritization frameworks (RICE, Kano) under resource and deadline constraints':
    'أطر ترتيب الأولويات (RICE وKano) تحت قيود الموارد والمواعيد',
  'Root cause analysis on a sudden 15% drop in daily active users':
    'تحليل السبب الجذري لانخفاض مفاجئ بنسبة 15% في المستخدمين النشطين يومياً',
  'Handling conflict between engineering feasibility and sales commitment':
    'التعامل مع تعارض بين جدوى الهندسة والتزام المبيعات',
  'Run discovery on a real product and write up what you learned':
    'أجرِ استكشافاً على منتج حقيقي واكتب ما تعلّمته',
  'Own a small product surface as an internal project':
    'تولَّ واجهة منتج صغيرة كمشروع داخلي',
  'Own a product area and its roadmap end to end':
    'تولَّ منطقة منتج وخارطتها من طرف إلى طرف',
  'Establish the metric set your team is judged on':
    'حدّد مجموعة المقاييس التي يُقاس بها فريقك',
  'Define the product portfolio strategy':
    'حدّد استراتيجية محفظة المنتجات',
  'Grow a product management team and its operating cadence':
    'طوّر فريق إدارة منتج وإيقاع عمله',
  'Maintain and refine a prioritised backlog that reflects current user and business value':
    'يحافظ على قائمة أعمال مرتّبة بالأولوية تعكس قيمة المستخدم والعمل الحالية ويحسّنها',
  'Write clear user stories with acceptance criteria the team can estimate':
    'يكتب قصص مستخدم واضحة بمعايير قبول يستطيع الفريق تقديرها',
  'Facilitate refinement, planning and review ceremonies with focus':
    'يسهّل جلسات التحسين والتخطيط والمراجعة بتركيز',
  'Answer the team’s questions fast enough that delivery never stalls':
    'يجيب عن أسئلة الفريق بسرعة تمنع تعطّل التسليم',
  'Keep the product vision and roadmap visible to everyone':
    'يبقي رؤية المنتج وخارطته ظاهرة للجميع',
  'Resolving a conflict between a stakeholder and the delivery team':
    'حلّ خلاف بين مسؤول وفريق التسليم',
  'Writing an acceptance criterion that removed ambiguity':
    'كتابة معيار قبول أزال الغموض',
  'Prioritising when everything is urgent':
    'ترتيب الأولويات حين يكون كل شيء عاجلاً',
  'Describing a delivery failure and what you changed afterwards':
    'وصف إخفاق في التسليم وما غيّرته بعده',
  'Own the backlog for one small team for a full quarter':
    'تولَّ قائمة الأعمال لفريق صغير ربع سنة كامل',
  'Get certified as a Scrum product owner and apply it on a real team':
    'احصل على شهادة مالك منتج Scrum وطبّقها على فريق حقيقي',
  'Run delivery for a full product area across squads':
    'أدر التسليم لمنطقة منتج كاملة عبر عدة فرق',
  'Coach new product owners on backlog quality':
    'درّب مالكي المنتج الجدد على جودة قائمة الأعمال',
  'Own the product operating model across teams':
    'تولَّ نموذج تشغيل المنتج عبر الفرق',
  'Lead a product management group':
    'قُد مجموعة إدارة منتج',
  'Map dependencies across teams and surface them before they become blockers':
    'يرسم خريطة الاعتماديات بين الفرق ويكشفها قبل أن تصبح عوائق',
  'Own the programme plan, milestones, resourcing and risk register':
    'يتولّى خطة البرنامج ومعالمه وموارده وسجل مخاطره',
  'Run structured status reporting for senior stakeholders':
    'يدير تقارير حالة منظمة للمسؤولين الكبار',
  'Drive governance and decision-making without adding unnecessary ceremony':
    'يدفع الحوكمة واتخاذ القرار دون إضافة إجراءات زائدة',
  'Coordinate multi-workstream launches so they land coherently':
    'ينسّق إطلاقات متعددة المسارات لتصل متماسكة',
  'Handling a dependency you discovered too late':
    'التعامل مع اعتمادية اكتشفتها متأخراً',
  'Reporting a red status to an executive audience':
    'تقديم حالة حرجة لجمهور تنفيذي',
  'Deciding what to escalate and what to resolve quietly':
    'تحديد ما تصعّده وما تحلّه بهدوء',
  'Rebuilding trust with a team after a missed commitment':
    'إعادة بناء الثقة مع فريق بعد إخفاق في التزام',
  'Coordinate a multi-team internal initiative with a real deadline':
    'نسّق مبادرة داخلية متعددة الفرق بموعد حقيقي',
  'Earn a project management certification and apply it on a live programme':
    'احصل على شهادة إدارة مشاريع وطبّقها على برنامج قائم',
  'Own a complex programme spanning several teams':
    'تولَّ برنامجاً معقّداً يمتد عبر عدة فرق',
  'Establish the reporting and governance rhythm':
    'أسّس إيقاع التقارير والحوكمة',
  'Direct a portfolio of programmes and the operating model':
    'قُد محفظة برامج ونموذج التشغيل',
  'Build the programme management capability in the organisation':
    'ابنِ قدرة إدارة البرامج في المؤسسة',
  'Own the annual marketing plan, budget allocation and channel mix':
    'يتولّى خطة التسويق السنوية وتوزيع الميزانية ومزيج القنوات',
  'Set positioning, messaging and campaign strategy with product and sales':
    'يضع مكانة المنتج ورسائله واستراتيجية الحملات مع المنتج والمبيعات',
  'Manage agencies and internal creative and channel teams':
    'يدير الوكالات والفرق الإبداعية وقنوات التسويق الداخلية',
  'Measure pipeline, awareness and engagement against target':
    'يقيس سلسلة الفرص والوعي والاندماج مقابل المستهدف',
  'Test and scale the channels that work, cutting the ones that do not':
    'يختبر القنوات الناجحة ويوسّعها ويوقف التي لا تعمل',
  'Rebalancing a budget when your biggest channel starts declining':
    'إعادة توزيع ميزانية حين تبدأ أكبر قناة لديك في التراجع',
  'Attributing pipeline in a long, complex sales cycle':
    'إسناد سلسلة الفرص في دورة بيع طويلة معقّدة',
  'Building a campaign for a product with no obvious audience':
    'بناء حملة لمنتج بلا جمهور واضح',
  'Choosing between brand spend and performance spend':
    'الاختيار بين الإنفاق على العلامة والإنفاق على الأداء',
  'Run paid campaigns for a small business or your own product':
    'أدر حملات مدفوعة لعمل صغير أو لمنتجك',
  'Take responsibility for one channel and its budget and targets':
    'تحمّل مسؤولية قناة واحدة وميزانيتها وأهدافها',
  'Own a channel or campaign portfolio with a real budget':
    'تولَّ قناة أو محفظة حملات بميزانية حقيقية',
  'Build the reporting that ties activity to commercial outcomes':
    'ابنِ التقارير التي تربط النشاط بالنتائج التجارية',
  'Own the full marketing plan and team':
    'تولَّ خطة التسويق كاملة والفريق',
  'Set brand and demand strategy across markets':
    'ضع استراتيجية العلامة والطلب عبر الأسواق',
  'Plan, launch and optimise paid search, paid social and display campaigns':
    'يخطّط حملات البحث المدفوع والتواصل المدفوع والإعلانات المرئية ويطلقها ويحسّنها',
  'Build and send lifecycle email campaigns that retain and re-engage users':
    'يبني حملات بريد لدورة حياة المستخدم تحتفظ به وتعيد تفعيله ويرسلها',
  'Manage audiences, pixels, tracking and attribution setup':
    'يدير الجماهير والبكسلات والتتبع وإعداد الإسناد',
  'Test creative, audiences and landing pages against clear hypotheses':
    'يختبر المحتوى والجماهير وصفحات الهبوط مقابل فرضيات واضحة',
  'Report on cost per acquisition, quality and contribution to revenue':
    'يقدّم تقارير عن تكلفة الاستحواذ وجودته ومساهمته في الإيراد',
  'Diagnosing a campaign that stopped performing':
    'تشخيص حملة توقفت عن الأداء',
  'Setting up attribution when a sale happens offline':
    'إعداد الإسناد حين يتم البيع دون اتصال',
  'Designing an A/B test for a page with low traffic':
    'تصميم اختبار A/B لصفحة بحركة قليلة',
  'Choosing between reach, engagement and conversion as the goal':
    'الاختيار بين الوصول والاندماج والتحويل كهدف',
  'Run small paid campaigns for a business and track the results':
    'أدر حملات مدفوعة صغيرة لعمل وتابع نتائجها',
  'Get certified on one ad platform and apply it to a real budget':
    'احصل على شهادة في منصة إعلانية وطبّقها على ميزانية حقيقية',
  'Own a channel and its full budget and reporting':
    'تولَّ قناة بميزانيتها وتقاريرها كاملة',
  'Build lifecycle automations that run without daily oversight':
    'ابنِ أتمتة لدورة حياة المستخدم تعمل دون متابعة يومية',
  'Own the acquisition plan across channels':
    'تولَّ خطة الاستحواذ عبر القنوات',
  'Set the measurement and experimentation standards':
    'ضع معايير القياس والتجريب',
  'Run keyword and intent research that maps to real customer journeys':
    'يجري بحث الكلمات المفتاحية والنوايا بما يطابق رحلات العملاء الفعلية',
  'Brief, review and optimise content with writers and subject experts':
    'يعدّ الموجزات ويراجع المحتوى ويحسّنه مع الكتّاب وخبراء المادة',
  'Own technical SEO foundations: crawlability, indexation, speed and structure':
    'يتولّى أسس تحسين البحث التقنية: الزحف والفهرسة والسرعة والبنية',
  'Earn authority through digital PR, partnerships and genuinely useful resources':
    'يكسب الثقة بالعلاقات العامة الرقمية والشراكات والمصادر المفيدة فعلاً',
  'Report on rankings, traffic and the revenue they eventually produce':
    'يقدّم تقارير عن الترتيب والزيارات والإيراد الذي تنتجه في النهاية',
  'Diagnosing a traffic drop after a site migration':
    'تشخيص هبوط الزيارات بعد نقل الموقع',
  'Deciding whether to update, consolidate or delete content':
    'تحديد ما إذا كان المحتوى يُحدَّث أو يُدمج أو يُحذف',
  'Explaining a ranking change without over-claiming causation':
    'شرح تغيّر في الترتيب دون ادعاء سببية مبالغ فيه',
  'Prioritising a technical SEO backlog by business impact':
    'ترتيب أولويات قائمة أعمال تحسين البحث التقنية بحسب الأثر على العمل',
  // --- Content, social and brand, below the fold ------------------------
  'Run a technical and content audit of a site you use and publish it':
    'أجرِ تدقيقاً تقنياً ومحتوى لموقع تستخدمه وانشره',
  'Build a small site and grow its organic traffic from zero':
    'ابنِ موقعاً صغيراً ونمِّ زياراته المجانية من الصفر',
  'Own organic performance for a set of key pages or topics':
    'تولَّ الأداء المجاني لمجموعة صفحات أو موضوعات أساسية',
  'Set the measurement and reporting for organic channels':
    'ضع القياس والتقارير للقنوات المجانية',
  'Own the organic growth strategy across markets':
    'تولَّ استراتيجية النمو المجاني عبر الأسواق',
  'Build an in-house content and SEO capability':
    'ابنِ قدرة محتوى وتحسين بحث داخلية',
  'Plan content calendars mapped to audience needs and business goals':
    'يخطّط تقاويم محتوى مرتبطة باحتياجات الجمهور وأهداف العمل',
  'Write and edit content that is genuinely useful and accurate for the audience':
    'يكتب المحتوى ويحرّره ليكون مفيداً ودقيقاً فعلاً للجمهور',
  'Brief designers and freelancers, and hold the quality bar on their output':
    'يعدّ موجزات للمصممين والمستقلين ويحافظ على سقف جودة مخرجاتهم',
  'Repurpose long-form work into the formats each channel actually rewards':
    'يعيد استخدام الأعمال الطويلة في الصيغ التي تكافئها كل قناة فعلاً',
  'Measure content on engagement and on the behaviour it changes':
    'يقيس المحتوى بالاندماج وبالسلوك الذي يغيّره',
  'Editing a piece written by someone more senior than you':
    'تحرير نص كتبه شخص أعلى منك',
  'Writing for an audience that disagrees with the product':
    'الكتابة لجمهور يخالف المنتج الرأي',
  'Balancing accuracy, search intent and persuasion':
    'الموازنة بين الدقة ونية البحث والإقناع',
  'Explaining why you would delete a high-traffic page':
    'شرح سبب حذف صفحة عالية الزيارات',
  'Write and publish regularly on a topic you know':
    'اكتب وانشر بانتظام في موضوع تعرفه',
  'Build a portfolio by contributing to credible publications':
    'ابنِ ملف أعمال بالمساهمة في منشورات موثوقة',
  'Own a content channel with a target audience and metrics':
    'تولَّ قناة محتوى بجمهور مستهدف ومقاييس',
  'Build the editorial calendar and the briefs behind it':
    'ابنِ التقويم التحريري والموجزات وراءه',
  'Own the content strategy and the team producing it':
    'تولَّ استراتيجية المحتوى والفريق المنتج له',
  'Set editorial standards across a brand portfolio':
    'ضع المعايير التحريرية عبر محفظة علامات',
  'Plan and publish content calendars across social platforms':
    'يخطّط تقاويم محتوى عبر منصات التواصل وينشرها',
  'Adapt one message per platform instead of repeating one post everywhere':
    'يكيّف الرسالة لكل منصة بدل تكرار منشور واحد في كل مكان',
  'Respond to comments and moderate community conversations daily':
    'يرد على التعليقات ويدير محادثات المجتمع يومياً',
  'Track platform-native metrics and report on what changed engagement':
    'يتابع مقاييس كل منصة ويقدّم تقريراً عما غيّر الاندماج',
  'Identify and brief creators, partners and brand collaborations':
    'يحدّد المبدعين والشركاء والتعاونات مع العلامات ويعدّ موجزاتها',
  'Handling a negative comment or a public complaint':
    'التعامل مع تعليق سلبي أو شكوى علنية',
  'Adapting one campaign across four platforms':
    'تكييف حملة واحدة عبر أربع منصات',
  'Measuring engagement in a way that means something':
    'قياس الاندماج بطريقة لها معنى',
  'Deciding when not to post':
    'تحديد متى لا تنشر',
  'Grow one account in a niche you care about and document it':
    'نمِّ حساباً في مجال يهمك ووثّق التجربة',
  'Take over a community and respond to people every day':
    'تولَّ مجتمعاً ورد على الناس يومياً',
  'Own a brand channel and its community':
    'تولَّ قناة علامة ومجتمعها',
  'Build the reporting and the content engine behind it':
    'ابنِ التقارير ومحرّك المحتوى وراءها',
  'Own social strategy across channels and markets':
    'تولَّ استراتيجية التواصل عبر القنوات والأسواق',
  'Build and lead the social team':
    'ابنِ فريق التواصل الاجتماعي وقُده',
  'Own brand positioning, architecture and messaging hierarchy':
    'يتولّى مكانة العلامة وبنيتها وتسلسل رسائلها',
  'Guard brand consistency across product, marketing, sales and partner channels':
    'يحافظ على اتساق العلامة عبر المنتج والتسويق والمبيعات وقنوات الشركاء',
  'Brief and manage creative partners delivering against the brand':
    'يعدّ موجزات لشركاء إبداعيين ويديرهم وفق العلامة',
  'Track brand health metrics such as awareness, association and preference':
    'يتابع مقاييس صحة العلامة مثل الوعي والارتباط والتفضيل',
  'Plan brand campaigns and launches across markets':
    'يخطّط حملات العلامة وإطلاقاتها عبر الأسواق',
  'Positioning a product that sits between two categories':
    'تحديد مكانة منتج يقع بين فئتين',
  'Resolving a conflict between brand consistency and local relevance':
    'حلّ تعارض بين اتساق العلامة والملاءمة المحلية',
  'Measuring brand health when attribution is weak':
    'قياس صحة العلامة حين يكون الإسناد ضعيفاً',
  'Briefing creative partners so the work comes back on the first attempt':
    'إعداد موجز لشركاء إبداعيين ليأتي العمل صحيحاً من المحاولة الأولى',
  'Write a positioning and messaging document for a real brand':
    'اكتب وثيقة مكانة ورسائل لعلامة حقيقية',
  'Run brand research and present the findings':
    'أجرِ بحثاً عن العلامة واعرض نتائجه',
  'Own a brand and its campaign calendar':
    'تولَّ علامة وتقويم حملاتها',
  'Govern identity application across channels':
    'احكم تطبيق الهوية عبر القنوات',
  'Own brand portfolio strategy':
    'تولَّ استراتيجية محفظة العلامات',
  'Sit on the executive team shaping company strategy':
    'اجلس في الفريق التنفيذي الذي يشكّل استراتيجية الشركة',
  // --- Product marketing, below the fold --------------------------------
  'Own positioning, messaging and the narrative sales uses with customers':
    'يتولّى مكانة المنتج ورسائله والرواية التي تستخدمها المبيعات مع العملاء',
  'Turn customer and market insight into positioning changes':
    'يحوّل رؤى العملاء والسوق إلى تغييرات في المكانة',
  'Plan and run product launches, including enablement for sales and support':
    'يخطّط لإطلاق المنتجات ويديره، بما فيه تمكين المبيعات والدعم',
  'Build competitive intelligence and keep the team honest about it':
    'يبني معرفة بالمنافسين ويبقي الفريق صادقاً بشأنها',
  'Define the ideal customer profile and the proof points that support it':
    'يحدّد ملف العميل الأمثل ونقاط الإثبات التي تسنده',
  'Repositioning a product that was not selling':
    'إعادة تموضع منتج لم يكن ينجح في السوق',
  'Explaining a product to a customer in one sentence':
    'شرح منتج لعميل في جملة واحدة',
  'A launch that missed its target and what you learned':
    'إطلاق لم يبلغ هدفه وما تعلّمته',
  'How you gathered insight without a large research budget':
    'كيف جمعت رؤى بميزانية بحث صغيرة',
  'Own positioning and messaging for one product line':
    'تولَّ المكانة والرسائل لخط منتجات واحد',
  'Support launches and build the enablement kit':
    'ادعم الإطلاقات وابنِ حزمة التمكين',
  'Own product marketing for a portfolio':
    'تولَّ تسويق المنتج لمحفظة منتجات',
  'Run launches end to end including the field work':
    'أدر الإطلاقات من طرف إلى طرف بما فيها العمل الميداني',
  'Own the go-to-market strategy across the portfolio':
    'تولَّ استراتيجية الإطلاق إلى السوق عبر المحفظة',
  'Lead the product marketing team and its practice':
    'قُد فريق تسويق المنتج وممارسته',
  // --- Credential glosses: the name stays Latin, the note is Arabic ------
  'Nursing registration (mandatory)':
    'تسجيل التمريض (إلزامي)',
  'Pharmacy Technician Registration (mandatory)':
    'تسجيل فني الصيدلة (إلزامي)',
  'Teaching registration (mandatory)':
    'التسجيل المهني للمعلمين (إلزامي)',
  'Safeguarding & Child Protection':
    'حماية الطفل والوقاية من الأذى',
  'First Aid':
    'الإسعاف الأولي',
  'First Aid / CPR':
    'الإسعاف الأولي والإنعاش القلبي الرئوي',
  'Clinical Simulation':
    'المحاكاة السريرية',
  'Subject specialism certification':
    'شهادة تخصص في المادة',
  'Facilitation skills certificate':
    'شهادة مهارات التيسير',
  'Coaching certification':
    'شهادة تدريب فردي',
  'Teaching qualification (e.g. PGCE / B.Ed)':
    'مؤهل تعليمي (مثل PGCE أو B.Ed)',
  'Teaching qualification (PGCE / B.Ed)':
    'مؤهل تعليمي (PGCE أو B.Ed)',
  'SENCO / Designated Safeguarding Lead':
    'SENCO أو مسؤول حماية معتمد',
  'Specialty certification (e.g. CEN, CCRN)':
    'شهادة تخصص (مثل CEN وCCRN)',
  'Health Information Management credential (RHIT)':
    'اعتماد إدارة معلومات الصحة (RHIT)',
  'MPH (Master of Public Health)':
    'MPH (ماجستير صحة عامة)',
  'Chartered Engineer (CEng / MICE)':
    'مهندس معتمد (CEng / MICE)',
  'CDM Regulations training':
    'تدريب على لوائح CDM',
  'GRC tools certification':
    'شهادة أدوات GRC',
  'CIA (in progress)':
    'CIA (قيد الإنجاز)',
  'CPA (US)':
    'CPA (أمريكي)',
  'CPC (Medical Coding)':
    'CPC (الترميز الطبي)',
  'CRMP (Compliance & Risk Management)':
    'CRMP (الامتثال وإدارة المخاطر)',
  'Royal Statistical Society accreditation':
    'اعتماد الجمعية الإحصائية الملكية',
  'Paralegal Diploma':
    'دبلوم مساعد قانوني',
  'SFE (Solicitors for the Future) certificate':
    'شهادة SFE (المحامون من أجل المستقبل)',
  'AAT Bookkeeping Level 1/2':
    'AAT لمسك الدفاتر، المستوى 1/2',
  'IEEE Membership':
    'عضوية IEEE',
  'Registered Medical Assistant (RMA)':
    'RMA (مساعد طبي مسجّل)',
  // --- The labels of a role card ------------------------------------------
  'Responsibilities': 'المسؤوليات',
  'Core skills': 'المهارات الأساسية',
  'Tools': 'الأدوات',
  'Career progression': 'مسار التطور الوظيفي',
  'What the interview covers': 'ما تغطّيه المقابلة',
  'Projects that prove it': 'مشاريع تثبت ذلك',
};
