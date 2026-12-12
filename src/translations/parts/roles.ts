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
    'يبني واجهات متجاوبة وعالية الأداء وسهلة الوصول بتقنيات الويب الحديثة مثل React وTypeScript وأنماط إدارة الحالة.',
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

  // --- The labels of a role card ------------------------------------------
  'Responsibilities': 'المسؤوليات',
  'Core skills': 'المهارات الأساسية',
  'Tools': 'الأدوات',
  'Career progression': 'مسار التطور الوظيفي',
  'What the interview covers': 'ما تغطّيه المقابلة',
  'Projects that prove it': 'مشاريع تثبت ذلك',
};
