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

  // --- The labels of a role card ------------------------------------------
  'Responsibilities': 'المسؤوليات',
  'Core skills': 'المهارات الأساسية',
  'Tools': 'الأدوات',
  'Career progression': 'مسار التطور الوظيفي',
  'What the interview covers': 'ما تغطّيه المقابلة',
  'Projects that prove it': 'مشاريع تثبت ذلك',
};
