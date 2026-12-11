/**
 * Arabic strings for the shared career catalogue.
 *
 * The catalogue in `shared/` is the platform’s shared vocabulary: the role
 * summaries, the skill names, the named progression paths, the career domain
 * labels and the roadmap engine’s own template text. Those strings are
 * rendered directly by the components, so in Arabic mode they must not fall
 * back to English.
 *
 * Keyed by the exact English source string, like every other catalogue in this
 * directory. Keys are copied programmatically from the source files, so a
 * lookup can only fail if the source itself changes.
 */

export const careerCatalogAr: Record<string, string> = {
  // --- Career domain labels ---
  'Technology & Software': 'التقنية والبرمجيات',
  'Engineering & Manufacturing': 'الهندسة والتصنيع',
  'Data & Analytics': 'البيانات والتحليلات',
  'Design & Creative': 'التصميم والإبداع',
  'Product & Leadership': 'المنتج والقيادة',
  'Business & Management': 'الأعمال والإدارة',
  'Operations & Supply Chain': 'العمليات وسلسلة التوريد',
  'Finance & Accounting': 'المحاسبة والتمويل',
  'Marketing & Growth': 'التسويق والنمو',
  'Sales & Revenue': 'المبيعات والإيرادات',
  'People & Human Resources': 'الموارد البشرية',
  'Healthcare & Life Sciences': 'الرعاية الصحية والعلوم الحيوية',
  'Education & Training': 'التعليم والتدريب',
  'Legal & Regulation': 'القانون والتنظيم',
  'Security & Compliance': 'الأمن والامتثال',

  // --- Role overviews ---
  // Technology & Software
  'Builds responsive, high-performance, accessible user interfaces using modern web technologies like React, TypeScript, and state management architectures.': 'يبني واجهات مستخدم سريعة الاستجابة وعالية الأداء وميسورة الوصول باستخدام تقنيات الويب الحديثة مثل React وTypeScript وبنى إدارة الحالة.',
  'Designs, implements, and maintains end-to-end applications spanning client-side interfaces, server-side APIs, database schemas, and cloud deployment pipelines.': 'يصمم وينشئ ويصون تطبيقات متكاملة النطاق تشمل واجهات العميل وواجهات برمجة التطبيقات على الخادم ومخططات قواعد البيانات ومسارات النشر السحابية.',
  'A generalist software engineering role covering application design, implementation, testing and maintenance across a product or platform.': 'دور هندسة برمجيات عام يغطي تصميم التطبيقات وإنشاءها واختبارها وصيانتها عبر منتج أو منصة.',
  'Builds and maintains mobile applications for iOS and Android, covering the full lifecycle from local storage to release and crash monitoring.': 'يبني ويصون تطبيقات الجوال لنظامي iOS وAndroid، مغطياً دورة الحياة كاملة من التخزين المحلي حتى الإصدار ومراقبة الأعطال.',
  'Protects product quality through test strategy, automated test suites, exploratory testing and defect analysis that reaches root cause.': 'يحمي جودة المنتج عبر استراتيجية الاختبار ومجموعات الاختبار الآلي والاختبار الاستكشافي وتحليل العيوب الذي يصل إلى السبب الجذري.',
  'Keeps production systems healthy and available by defining service objectives, building observability, and making infrastructure failure boring.': 'يحافظ على سلامة أنظمة الإنتاج وتوافرها عبر تحديد أهداف الخدمة وبناء قابلية الرصد وجعل أعطال البنية التحتية متوقعةً ومحسوبة.',
  'Develops, tunes, evaluates, and deploys machine learning models and LLM-powered applications into scalable production environments.': 'يطوّر ويضبط ويقيّم وينشر نماذج تعلّم الآلة والتطبيقات المعتمدة على النماذج اللغوية الكبيرة في بيئات إنتاج قابلة للتوسع.',
  'Automates cloud infrastructure provisioning, CI/CD deployment pipelines, system observability, and security posture across enterprise environments.': 'يتمت بنية السحابة وخطوط النشر عبر CI/CD وقابلية رصد الأنظمة ومنظومة الأمن عبر بيئات المؤسسة.',
  // Security & Compliance
  'Protects enterprise networks, cloud infrastructure, and data assets by monitoring threats, analyzing vulnerabilities, and mitigating security incidents.': 'يحمي شبكات المؤسسات والبنية السحابية وأصول البيانات عبر مراقبة التهديدات وتحليل الثغرات وتخفيف الحوادث الأمنية.',
  // Data & Analytics
  'Transforms complex raw datasets into actionable commercial insights, executive dashboards, and statistical models that guide key business decisions.': 'يحوّل مجموعات البيانات الخام المعقدة إلى رؤى تجارية قابلة للتنفيذ ولوحات متابعة تنفيذية ونماذج إحصائية تقود القرارات التجارية الكبرى.',
  'Builds statistical and machine-learning models to answer open-ended business questions and translates model output into decisions people can act on.': 'يبني نماذج إحصائية ونماذج تعلّم آلي للإجابة عن الأسئلة التجارية المفتوحة، ويحوّل مخرجات النماذج إلى قرارات قابلة للتنفيذ.',
  'Builds the modelled data layer that turns raw events and business definitions into reliable, tested, reusable metrics for every team.': 'يبني طبقة البيانات النموذجية التي تحوّل الأحداث الخام والتعريفات التجارية إلى مؤشرات موثوقة ومختبَرة وقابلة لإعادة الاستخدام لكل فريق.',
  'Turns organisational data into reporting and decision support through semantic models, dashboards and recurring performance reviews.': 'يحوّل بيانات المؤسسة إلى تقارير ودعم للقرار عبر النماذج الدلالية ولوحات المتابعة ومراجعات الأداء الدورية.',
  // Security & Compliance
  'Designs and builds the security controls that protect products and platforms, from threat modelling through to secure implementation and detection.': 'يصمم ويبني ضوابط الأمن التي تحمي المنتجات والمنصات، من نمذجة التهديدات حتى التنفيذ الآمن والكشف.',
  'Assesses client or organisational security maturity, runs assurance reviews, and translates findings into prioritised remediation plans.': 'يقيّم النضج الأمني للعميل أو المؤسسة، ويجري مراجعات الضمان، ويحوّل النتائج إلى خطط معالجة مرتبة حسب الأولوية.',
  // Design & Creative
  'Researches user needs, crafts intuitive interaction architectures, and engineers design systems that deliver delightful, accessible digital experiences.': 'يبحث في احتياجات المستخدمين، ويصمم بنى تفاعل بديهية، ويبني أنظمة تصميم توفّر تجارب رقمية ممتعة وميسورة الوصول.',
  'Designs the end-to-end experience of a digital product, from the problem framing and research through to shipped, tested interfaces.': 'يصمم تجربة المنتج الرقمي من طرفها إلى طرف، من تأطير المشكلة والبحث حتى الواجهات المُطلَقة والمختبَرة.',
  'Creates visual communication across print and digital — from brand identity and campaign artwork to production-ready files for press and packaging.': 'يبني التواصل البصري عبر المطبوعات والرقمي — من هوية العلامة التجارية وتصميمات الحملات إلى ملفات جاهزة للإنتاج للصحافة والتغليف.',
  'Builds and evolves brand identities, from positioning and naming through to the visual and verbal system applied across every touchpoint.': 'يبني ويطوّر هويات العلامات التجارية، من التموضع والتسمية إلى النظام البصري واللغوي المطبَّق في كل نقطة تماس.',
  'Produces motion graphics, explainer animation and video content that communicate clearly and hold attention across formats.': 'ينتج موشن جرافيك ورسوماً توضيحية ومحتوى فيديو يشرح بوضوح ويحافظ على الانتباه عبر الصيغ المختلفة.',
  // Product & Leadership
  'Leads cross-functional product discovery, roadmapping, backlog prioritization, and launch execution to deliver impactful user experiences and commercial outcomes.': 'يقود اكتشاف المنتج وخارطة الطريق وترتيب الأولويات في قائمة الأعمال وتنفيذ الإطلاق عبر الفرق، لتحقيق تجارب مستخدم مؤثرة ونتائج تجارية.',
  'Owns the clarity of a product backlog, turning strategy and user needs into ordered, well-understood work the team can deliver.': 'يملك وضوح قائمة أعمال المنتج، محوّلاً الاستراتيجية واحتياجات المستخدم إلى عمل مرتّب ومفهوم جيداً يمكن للفريق تسليمه.',
  'Coordinates complex, multi-team programmes so that dependencies, risk and communication stay managed across a portfolio of work.': 'ينسّق برامج معقدة متعددة الفرق بحيث تبقى الاعتماديات والمخاطر والتواصل تحت إدارة عبر محفظة من الأعمال.',
  // Marketing & Growth
  'Owns the marketing plan for a product or brand, allocating budget across channels and holding the team to measurable commercial outcomes.': 'يملك خطة التسويق لمنتج أو علامة تجارية، موزعاً الميزانية على القنوات وملزماً الفريق بنتائج تجارية قابلة للقياس.',
  'Runs the day-to-day digital acquisition engine across paid, email, social and search, optimising against cost and quality targets.': 'يدير محرك الاستحواذ الرقمي اليومي عبر الإعلانات المدفوعة والبريد ووسائل التواصل والبحث، محسّناً مقابل أهداف التكلفة والجودة.',
  'Improves organic search visibility by understanding intent, shaping content and earning authority, then measuring it honestly.': 'يحسّن ظهور البحث العضوي بفهم نية البحث، وصياغة المحتوى، وكسب السلطة، ثم قياسه بموضوعية.',
  'Produces the written, visual and video content that builds audience trust and moves people toward a decision.': 'ينتج المحتوى المكتوب والبصري والفيديو الذي يبني ثقة الجمهور ويدفع الناس نحو قرار.',
  'Builds and manages an organic social presence, turning platform behaviour and community response into content that builds a following.': 'يبني ويدير حضوراً عضوياً على منصات التواصل، محوّلاً سلوك المنصة واستجابة المجتمع إلى محتوى يبني متابعين.',
  'Owns a brand’s positioning, identity and market presence, keeping it coherent from the brief through to every customer touchpoint.': 'يملك تموضع العلامة التجارية وهويتها وحضورها في السوق، محافظاً على اتساقها من موجز العمل حتى كل نقطة تماس مع العميل.',
  // Product & Leadership
  'Sits between product, sales and marketing — owning the positioning, messaging, launches and market insight that make a product sell.': 'يقع بين المنتج والمبيعات والتسويق — يملك التموضع والرسائل وإطلاق المنتجات ورؤى السوق التي تجعل المنتج يُباع.',
  // Business
  'Bridges business and delivery by turning messy requirements into analysed, testable processes and clear recommendations.': 'يجسر بين الأعمال والتنفيذ عبر تحويل المتطلبات الفوضوية إلى عمليات محلَّلة وقابلة للاختبار وتوصيات واضحة.',
  'Diagnoses hard organisational problems, tests hypotheses against evidence, and works alongside clients to implement change.': 'يشخّص المشكلات التنظيمية الصعبة، ويختبر الفرضيات في ضوء الأدلة، ويعمل مع العملاء على تنفيذ التغيير.',
  'Runs the day-to-day engine of a business — process, capacity, cost and service levels — and improves them systematically.': 'يدير المحرك اليومي للأعمال — العمليات والقدرة والتكلفة ومستويات الخدمة — ويطوّرها بشكل منهجي.',
  'Delivers a defined scope of work on time and to budget, coordinating the people, dependencies and decisions it needs.': 'يسلّم نطاق عمل محدداً في الوقت المحدد وضمن الميزانية، منسقاً الأشخاص والاعتماديات والقرارات التي يحتاجها.',
  'Identifies and pursues new commercial opportunities, from partnership and market development through to commercial agreements.': 'يحدد الفرص التجارية الجديدة ويسعى إليها، من الشراكة وتطوير السوق وصولاً إلى الاتفاقيات التجارية.',
  'Identifies opportunities, builds a business around them and carries the commercial, operational and personal risk of doing so.': 'يحدد الفرص ويبني مشروعاً حولها ويتحمل المخاطر التجارية والتشغيلية والشخصية المترتبة على ذلك.',
  // Operations & Supply Chain
  'Plans and runs the flow of materials and finished goods, balancing availability, cost, inventory and supplier performance.': 'يخطط ويدير تدفق المواد والبضائع النهائية، بموازنة التوافر والتكلفة والمخزون وأداء الموردين.',
  'Keeps stock levels right by forecasting demand, setting replenishment parameters and absorbing supply shocks.': 'يحافظ على مستويات المخزون المناسبة عبر التنبؤ بالطلب وتحديد معايير إعادة التوريد وامتصاص صدمات التوريد.',
  'Sources goods and services at the best total cost, manages supplier performance and keeps the organisation compliant in buying.': 'يوفّر السلع والخدمات بأفضل تكلفة إجمالية، ويدير أداء الموردين ويحافظ على امتثال المؤسسة في الشراء.',
  'Keeps goods and orders moving on time by coordinating carriers, warehouses, documentation and delivery performance.': 'يحافظ على حركة البضائع والطلبات في مواعيدها عبر تنسيق الناقلين والمستودعات والوثائق وأداء التسليم.',
  // Finance & Accounting
  'Turns financial data into forward-looking analysis — budgets, forecasts and models that tell leaders what happens next.': 'يحوّل البيانات المالية إلى تحليل استشراقي — موازنات وتوقعات ونماذج تخبر القادة بما سيحدث لاحقاً.',
  'Records, reconciles and reports on financial transactions so the organisation can trust its numbers and meet its obligations.': 'يسجّل المعاملات المالية ويطابقها ويقدم تقارير عنها، حتى تثق المؤسسة بأرقامها وتفي بالتزاماتها.',
  'Helps individuals and organisations plan for financial goals — investments, retirement, tax and protection — with clear, honest advice.': 'يساعد الأفراد والمؤسسات على التخطيط لأهدافهم المالية — الاستثمارات والتقاعد والضرائب والحماية — بنصيحة واضحة وصادقة.',
  'Researches companies, markets and instruments to produce recommendations that other people can act on.': 'يبحث في الشركات والأسواق والأدوات المالية ليقدم توصيات يمكن للآخرين تنفيذها.',
  'Advises individuals and businesses on tax position, planning and compliance, keeping advice defensible and current.': 'يقدم المشورة للأفراد والأعمال بشأن الوضع الضريبي والتخطيط والامتثال، مع إبقاء المشورة قابلة للدفاع ومحدثة.',
  'Manages cash, funding and banking relationships so the organisation always has the liquidity it needs, at the right cost.': 'يدير النقد والتمويل وعلاقات البنوك بحيث تمتلك المؤسسة دائماً السيولة التي تحتاجها بالتكلفة المناسبة.',
  // Sales & Revenue
  'Builds the customer relationships that produce revenue, from prospecting and qualifying through to closing and account growth.': 'يبني علاقات العملاء التي تحقق الإيرادات، من البحث عن الفرص وتؤهيلها حتى الإغلاق ونمو الحساب.',
  'Owns a portfolio of customers and prospects end to end, growing revenue through new business and account expansion.': 'يملك محفظة من العملاء والعملاء المحتملين من طرفها إلى طرف، وينمّي الإيرادات عبر أعمال جديدة وتوسعة الحسابات.',
  'Makes the revenue engine measurable and efficient — the data, tooling, process and reporting that sales teams run on.': 'يجعل محرك الإيرادات قابلاً للقياس وفعالاً — البيانات والأدوات والعمليات والتقارير التي تعمل عليها فرق المبيعات.',
  'Keeps customers achieving the outcomes they bought, which is what makes them stay and expand.': 'يحافظ على تحقيق العملاء للنتائج التي اشتروها من أجلها، وهذا ما يجعلهم يبقون ويوسّعون.',
  // People & Human Resources
  'Finds and secures the people an organisation needs, from defining the right profile to closing the offer and onboarding the hire.': 'يجد ويؤمّن الأشخاص الذين تحتاجهم المؤسسة، من تحديد الملف المناسب إلى إغلاق العرض وإدماج الموظف الجديد.',
  'Owns the hiring pipeline design and the candidate journey, making sure the process finds the right people and treats them well.': 'يملك تصميم مسار التوظيف ورحلة المرشحين، بما يضمن أن العملية تجد الأشخاص المناسبين وتعاملهم باحترام.',
  'Runs the day-to-day people operations — policies, records, employee relations and the practical support that keeps people working well.': 'يدير عمليات الموظفين اليومية — السياسات والسجلات وعلاقات الموظفين والدعم العملي الذي يبقي العمل ساراً.',
  'Partners with a business unit as a strategic people adviser, shaping workforce plans, performance and culture alongside the leaders.': 'يشترك مع وحدة أعمال كمستشار استراتيجي في الموارد البشرية، ويصوغ خطط القوى العاملة والأداء والثقافة إلى جانب القادة.',
  'Designs and delivers learning that changes behaviour — needs analysis, programme design, facilitation and measuring transfer.': 'يصمم وينفذ تعلماً يغيّر السلوك — تحليل الاحتياجات وتصميم البرنامج والتيسير وقياس انتقال الأثر.',
  'Designs and administers pay and benefits so the organisation can attract, retain and treat people fairly and within budget.': 'يصمم ويُدير الأجور والمزايا بحيث تستطيع المؤسسة جذب الكفاءات واستبقائها ومعاملتها بإنصاف وضمن الميزانية.',
  'Makes the people systems work — payroll, contracts, systems, reporting and the operational backbone of the employee experience.': 'يجعل أنظمة الموارد البشرية تعمل — كشوف الأجور والعقود والأنظمة والتقارير والبنية التشغيلية التي يقوم عليها تجربة الموظف.',
  'Turns people data into decisions about headcount, performance, engagement and where the organisation needs to change.': 'يحوّل بيانات الموارد البشرية إلى قرارات بشأن القوى العاملة والأداء وال参与的 وأين تحتاج المؤسسة إلى التغيير.',
  // Healthcare & Life Sciences
  'Delivers direct clinical care, assesses patients and coordinates their treatment alongside the wider care team.': 'يقدم الرعاية السريرية المباشرة، ويقيّم المرضى، وينسّق علاجهم إلى جانب فريق الرعاية الأوسع.',
  'Supports clinical teams day to day by preparing patients, keeping records accurate and keeping the practice running smoothly.': 'يدعم الفرق السريرية يومياً عبر تحضير المرضى والحفاظ على دقة السجلات وتشغيل العيادة بسلاسة.',
  'Keeps a healthcare service running well — scheduling, records, compliance, quality and the operational detail behind care.': 'يحافظ على حسن تشغيل خدمة صحية — الجدولة والسجلات والامتثال والجودة والتفاصيل التشغيلية خلف الرعاية.',
  'Supports the dispensing and supply side of pharmacy work, handling prescriptions, stock and patient interaction accurately.': 'يدعم جانب الصرف والتوريد في عمل الصيدلة، ويتعامل مع الوصفات والمخزون والتواصل مع المرضى بدقة.',
  'Studies population health data to find the patterns behind outcomes and design interventions that actually improve them.': 'يدرس بيانات صحة السكان للعثور على الأنماط الكامنة وراء النتائج، ويصمم تدخلات تحسّنها فعلياً.',
  // Education & Training
  'Teaches a curriculum to learners, plans lessons, assesses progress and creates the conditions in which people can succeed.': 'يدرّس منهجاً دراسياً للمتعلمين، ويخطط للدروس، ويقيس التقدم، ويهيئ الظروف التي ينجح فيها الناس.',
  'Teaches a specialist subject to students aged 11-18, preparing them for examinations and for life beyond school.': 'يدرّس مادة تخصصية لطلاب من 11 إلى 18 سنة، ويهيئهم للامتحانات وحياة ما بعد المدرسة.',
  'Teaches and supports learners with additional needs, adapting provision so that every learner can access the curriculum.': 'يدرّس ويدعم المتعلمين ذوي الاحتياجات الإضافية، ويكيّف البرامج التعليمية بحيث يمكن لكل متعلم الوصول إلى المنهج.',
  'Designs coherent learning journeys that sequence knowledge and skills deliberately across a course or programme.': 'يصمم مسارات تعليمية متكاملة ترتب المعرفة والمهارات بترتيب مقصود عبر دورة أو برنامج.',
  'Delivers practical training that helps people do their jobs better, whether in a classroom, on the floor or online.': 'ينفذ تدريباً عملياً يساعد الناس على أداء أعمالهم بشكل أفضل، سواء في قاعة تدريبية أو على أرض العمل أو عبر الإنترنت.',
  // Legal & Regulation
  'Supports legal teams with document preparation, research and case administration so the team can focus on the law.': 'يدعم الفرق القانونية بإعداد الوثائق والبحث وإدارة القضايا حتى يتركّز الفريق على القانون.',
  'Qualified legal support who runs case work, legal research and matter management under the supervision of a lawyer.': 'دعم قانوني مؤهل يتولى أعمال القضايا والبحث القانوني وإدارة الملفات تحت إشراف محامٍ.',
  'Drafts, negotiates and manages commercial contracts so the business can commit safely and get paid on time.': 'صيغ ويفاوض ويدير العقود التجارية حتى تلتزم الشركة بأمان وتحصل على مستحقاتها في موعدها.',
  'Makes sure the organisation complies with the rules that apply to it, and builds controls that keep compliance from depending on memory.': 'يتأكد من امتثال المؤسسة للقواعد المنطبقة عليها، ويبني ضوابط تجعل الامتثال لا يعتمد على الذاكرة.',
  // Business
  'Identifies and quantifies the risks an organisation carries, and works with teams to reduce them before they bite.': 'يحدد المخاطر التي تحملها المؤسسة ويكمّمها، ويعمل مع الفرق على الحد منها قبل أن تصيب.',
  // Finance & Accounting
  'Records the day-to-day financial transactions of a business and keeps the books ready for reporting and tax.': 'يسجّل المعاملات المالية اليومية للشركة ويجهّز الدفاتر للتقارير والضرائب.',
  'Supports audit engagements with testing, evidence gathering and working papers that hold up to review.': 'يدعم مهام التدقيق بالاختبار وجمع الأدلة وأوراق العمل التي تصمد أمام المراجعة.',
  // Engineering & Manufacturing
  'Designs and develops mechanical systems and products, from concept and calculation through to manufacture and test.': 'يصمم ويطور الأنظمة والمنتجات الميكانيكية، من الفكرة والحساب حتى التصنيع والاختبار.',
  'Designs and delivers the physical infrastructure — structures, transport, water and drainage — that communities rely on.': 'يصمم وينفذ البنية التحتية المادية — الإنشاءات والنقل والمياه والصرف — التي تعتمد عليها المجتمعات.',
  'Designs and delivers electrical systems — power, control, instrumentation and electronics — safely and reliably.': 'يصمم وينفذ الأنظمة الكهربائية — الطاقة والتحكم والقياس والإلكترونيات — بأمان وموثوقية.',
  'Improves how things are made — designing the process, the tooling and the line that produces them reliably and at the right cost.': 'يحسّن طريقة التصنيع — تصميم العملية والأدوات وخط الإنتاج الذي يصنعها بموثوقية وبالتكلفة المناسبة.',
  'Protects product and process quality by defining requirements, testing rigorously and making sure problems never reach the customer.': 'يحمي جودة المنتج والعملية عبر تحديد المتطلبات والاختبار بدقّة والتأكد من أن المشكلات لا تصل إلى العميل أبداً.',
  'Designs buildings and spaces, turning requirements and constraints into places that work for the people who use them.': 'يصمم المباني والمساحات، محوّلاً المتطلبات والقيود إلى أماكن تعمل جيداً لمن يستخدمونها.',

  // --- Core skills ---
  // Technical
  'React': 'React',
  'TypeScript': 'TypeScript',
  'JavaScript (ES6+)': 'JavaScript (ES6+)',
  'HTML5 & Modern CSS': 'HTML5 و CSS الحديثة',
  'State Management': 'إدارة الحالة',
  // Analytical & research
  'Web Performance Optimization': 'تحسين أداء الويب',
  // Tooling
  'Git & Version Control': 'Git وإدارة الإصدارات',
  // Technical
  'REST & GraphQL APIs': 'واجهات REST و GraphQL',
  'Node.js & Express': 'Node.js و Express',
  // Analytical & research
  'SQL & Database Design': 'SQL وتصميم قواعد البيانات',
  // Technical
  'RESTful API Architecture': 'معمارية واجهات RESTful',
  // Domain knowledge
  'Authentication & Security': 'المصادقة والأمن',
  // Technical
  'Programming Fundamentals': 'أساسيات البرمجة',
  // Analytical & research
  'Data Structures & Algorithms': 'هياكل البيانات والخوارزميات',
  // Technical
  'Automated Testing': 'الاختبار الآلي',
  // Analytical & research
  'Debugging & Problem Solving': 'التنصيح وحل المشكلات',
  // Technical
  'Mobile SDK Development (React Native / Flutter / Swift / Kotlin)': 'تطوير حزم الجوال SDK (React Native / Flutter / Swift / Kotlin)',
  'TypeScript or Kotlin/Swift': 'TypeScript أو Kotlin/Swift',
  // Domain knowledge
  'Mobile UI & Navigation Patterns': 'أنماط واجهة وتصفح الجوال',
  // Technical
  'Local Storage & Offline Sync': 'التخزين المحلي والمزامنة دون اتصال',
  // Analytical & research
  'Test Strategy & Design': 'استراتيجية وتصميم الاختبار',
  // Technical
  'Automated Testing (Playwright / Cypress / Selenium)': 'الاختبار الآلي (Playwright / Cypress / Selenium)',
  'API & Contract Testing': 'اختبار واجهات برمجة التطبيقات والعقود',
  // Analytical & research
  'Defect Analysis & Root Cause': 'تحليل العيوب والسبب الجذري',
  // Technical
  'Linux System Administration': 'إدارة أنظمة Linux',
  // Tooling
  'Observability (Prometheus / Grafana)': 'قابلية الرصد (Prometheus / Grafana)',
  // Domain knowledge
  'Incident Response & Post-Mortems': 'الاستجابة للحوادث وتحليل ما بعد الحوادث',
  // Tooling
  'Infrastructure as Code (Terraform)': 'البنية التحتية كشيفرة (Terraform)',
  // Analytical & research
  'Capacity Planning & Scaling': 'تخطيط القدرة والتوسّع',
  // Domain knowledge
  'Networking & Security (VPC, DNS, TLS)': 'الشبكات والأمن (VPC, DNS, TLS)',
  // Analytical & research
  'Distributed Systems': 'الأنظمة الموزعة',
  // Technical
  'Python': 'Python',
  'PyTorch / TensorFlow': 'PyTorch / TensorFlow',
  // Analytical & research
  'Machine Learning Fundamentals': 'أساسيات تعلّم الآلة',
  // Technical
  'LLMs & Prompt Engineering': 'النماذج اللغوية الكبيرة وهندسة التلقين',
  'Vector DBs & RAG': 'قواعد البيانات المتجهية و RAG',
  // Analytical & research
  'Data Preprocessing & Feature Engineering': 'المعالجة الأولية للبيانات وهندسة السمات',
  // Tooling
  'Git & Linux CLI': 'Git وواجهة سطر أوامر Linux',
  // Technical
  'Cloud Architecture (AWS / GCP / Azure)': 'معمارية السحابة (AWS / GCP / Azure)',
  // Tooling
  'Docker & Containerization': 'Docker والحاويات',
  'CI/CD (GitHub Actions / GitLab)': 'CI/CD (GitHub Actions / GitLab)',
  // Domain knowledge
  'Network Security & Protocols': 'أمن الشبكات والبروتوكولات',
  // Tooling
  'SIEM & Threat Detection (Splunk/Sentinel)': 'SIEM وكشف التهديدات (Splunk/Sentinel)',
  // Analytical & research
  'Vulnerability Management': 'إدارة الثغرات',
  // Domain knowledge
  'Incident Response Procedures': 'إجراءات الاستجابة للحوادث',
  // Technical
  'Linux & Scripting (Python/Bash)': 'Linux والبرمجة النصية (Python/Bash)',
  // Domain knowledge
  'Security Frameworks (NIST/ISO)': 'أطر الأمن (NIST/ISO)',
  // Analytical & research
  'SQL': 'SQL',
  // Tooling
  'Data Visualization (Tableau/Power BI)': 'تصور البيانات (Tableau/Power BI)',
  // Analytical & research
  'Excel / Spreadsheets Modeling': 'Excel / نمذجة جداول البيانات',
  // Technical
  'Python for Data Analysis': 'Python لتحليل البيانات',
  // Analytical & research
  'Statistical Analysis': 'التحليل الإحصائي',
  // Communication
  'Business Communication': 'التواصل التجاري',
  // Analytical & research
  'Experimental Design & A/B Testing': 'تصميم التجارب واختبار A/B',
  // Communication
  'Data Visualization & Communication': 'تصور البيانات والتواصل',
  // Technical
  'Data Modelling & Warehousing': 'نمذجة البيانات والمستودعات',
  // Tooling
  'dbt (Data Build Tool)': 'dbt (Data Build Tool)',
  // Analytical & research
  'Data Quality & Testing': 'جودة البيانات والاختبار',
  // Tooling
  'Version Control for Data (Git)': 'إدارة إصدارات البيانات (Git)',
  // Business
  'Business Metric Definition': 'تعريف المؤشرات التجارية',
  // Tooling
  'Data Visualisation & Dashboarding': 'تصور البيانات ولوحات المتابعة',
  // Analytical & research
  'Spreadsheet & Modelling': 'جداول البيانات والنمذجة',
  'Data Validation & Reconciliation': 'التحقق من البيانات ومطابقتها',
  // Domain knowledge
  'Application Security': 'أمن التطبيقات',
  // Analytical & research
  'Threat Modelling': 'نمذجة التهديدات',
  // Technical
  'Secure Code Review': 'مراجعة الشيفرة الآمنة',
  'Cryptography Fundamentals': 'أساسيات التشفير',
  // Domain knowledge
  'Control Testing & Audit': 'اختبار الضوابط والتدقيق',
  // Analytical & research
  'Risk Assessment & Rating': 'تقييم المخاطر وتصنيفها',
  // Communication
  'Evidence Collection & Documentation': 'جمع الأدلة والتوثيق',
  // Domain knowledge
  'Regulatory Requirements (GDPR, SOC2)': 'المتطلبات التنظيمية (GDPR, SOC2)',
  // Communication
  'Client Communication & Reporting': 'التواصل مع العميل وإعداد التقارير',
  // Tooling
  'Figma & Design Systems': 'Figma وأنظمة التصميم',
  // Domain knowledge
  'Interaction & UX Design': 'تصميم التفاعل وتجربة المستخدم',
  // Analytical & research
  'User Research & Usability Testing': 'بحث المستخدمين واختبار قابلية الاستخدام',
  // Domain knowledge
  'Visual Hierarchy & Typography': 'التسلسل البصري والطباعة',
  'Accessibility (WCAG AA)': 'إتاحة الوصول (WCAG AA)',
  // Communication
  'Design-to-Code Handoff': 'تسليم التصميم إلى الشيفرة',
  // Domain knowledge
  'Prototyping & Wireframing': 'النماذج الأولية والمخططات السلكية',
  // Tooling
  'Adobe Creative Suite (Illustrator / Photoshop / InDesign)': 'Adobe Creative Suite (Illustrator / Photoshop / InDesign)',
  // Domain knowledge
  'Typography & Layout': 'الطباعة والتخطيط',
  'Colour Theory & Application': 'نظرية اللون وتطبيقها',
  'Brand Application': 'تطبيق هوية العلامة التجارية',
  'Prepress & Print Production': 'ما قبل الطباعة والإنتاج الطباعي',
  // Analytical & research
  'Visual Composition & Art Direction': 'التكوين البصري والإخراج الفني',
  // Domain knowledge
  'Visual Identity Systems': 'أنظمة الهوية البصرية',
  // Business
  'Brand Strategy & Positioning': 'استراتيجية العلامة التجارية والتموضع',
  // Analytical & research
  'Art Direction': 'الإخراج الفني',
  // Communication
  'Presentation & Rationale': 'العرض والتبرير',
  // Tooling
  'After Effects & Motion Graphics': 'After Effects والموشن جرافيك',
  // Domain knowledge
  'Video Editing & Storyboarding': 'مونتاج الفيديو والسيناريو البصري',
  'Sound Design & Mixing': 'تصميم الصوت والمزج',
  // Analytical & research
  'Visual Timing & Easing': 'التوقيت البصري والتنعيم',
  // Tooling
  'Colour Grading': 'تصحيح الألوان',
  // Communication
  'Creative Brief Interpretation': 'تفسير الموجز الإبداعي',
  // Business
  'Product Discovery & Strategy': 'اكتشاف المنتج والاستراتيجية',
  // Domain knowledge
  'User Research & Customer Interviews': 'بحث المستخدمين ومقابلات العملاء',
  // Analytical & research
  'Data-Driven Decision Making': 'اتخاذ القرار المبني على البيانات',
  // Business
  'Roadmapping & Prioritization': 'خرائط الطريق وترتيب الأولويات',
  // Leadership
  'Cross-Functional Leadership': 'القيادة عبر الفرق',
  // Technical
  'Technical Literacy': 'المعرفة التقنية',
  // Business
  'Backlog Management': 'إدارة قائمة الأعمال',
  'User Stories & Acceptance Criteria': 'قصص المستخدم ومعايير القبول',
  // Communication
  'Stakeholder Communication': 'التواصل مع أصحاب المصلحة',
  // Business
  'Programme & Project Management': 'إدارة البرامج والمشاريع',
  // Analytical & research
  'Dependency & Risk Management': 'إدارة الاعتماديات والمخاطر',
  // Business
  'Budget & Resource Planning': 'تخطيط الميزانية والموارد',
  'Marketing Strategy & Planning': 'استراتيجية التسويق والتخطيط',
  // Domain knowledge
  'Brand Positioning & Messaging': 'تموضع العلامة التجارية والرسائل',
  // Business
  'Budget & Channel Allocation': 'توزيع الميزانية على القنوات',
  // Analytical & research
  'Campaign Performance Measurement': 'قياس أداء الحملات',
  // Business
  'Agency & Vendor Management': 'إدارة الوكالات والمزودين',
  // Domain knowledge
  'Paid Search & Paid Social': 'البحث المدفوع والإعلانات الاجتماعية المدفوعة',
  'Email & Lifecycle Marketing': 'التسويق بالبريد ودورة حياة العميل',
  // Technical
  'Conversion Tracking & Attribution': 'تتبع التحويل والإسناد',
  // Analytical & research
  'Audience Targeting & Segmentation': 'استهداف الجمهور وتقسيمه',
  // Communication
  'Copywriting & Creative Testing': 'كتابة النصوص الإعلانية واختبار الإبداع',
  // Analytical & research
  'Keyword & Search Intent Research': 'بحث الكلمات المفتاحية ونية البحث',
  // Technical
  'Technical SEO (Crawl, Index, Schema)': 'SEO التقني (Crawl, Index, Schema)',
  // Domain knowledge
  'Content Optimisation': 'تحسين المحتوى',
  // Technical
  'On-Page SEO & Internal Linking': 'SEO داخل الصفحة والروابط الداخلية',
  // Tooling
  'Analytics & Reporting (GA4, Search Console)': 'التحليلات والتقارير (GA4, Search Console)',
  // Business
  'Link Building & Digital PR': 'بناء الروابط والعلاقات العامة الرقمية',
  'Content Strategy & Planning': 'استراتيجية المحتوى والتخطيط',
  // Communication
  'Copywriting & Editing': 'كتابة النصوص الإعلانية والتحرير',
  // Domain knowledge
  'SEO Content Writing': 'كتابة المحتوى المحسّن لمحركات البحث',
  // Analytical & research
  'Audience Research & Personas': 'بحث الجمهور والشخصيات النموذجية',
  // Tooling
  'Content Repurposing': 'إعادة توظيف المحتوى',
  // Domain knowledge
  'Brand Voice & Tone': 'صوت العلامة التجارية ونبرتها',
  // Business
  'Social Media Strategy': 'استراتيجية وسائل التواصل الاجتماعي',
  // Communication
  'Content Creation & Copywriting': 'صناعة المحتوى وكتابة النصوص',
  'Community Management': 'إدارة المجتمع',
  // Analytical & research
  'Platform Analytics': 'تحليلات المنصة',
  // Domain knowledge
  'Social Advertising Basics': 'أساسيات الإعلانات الاجتماعية',
  'Brand Architecture & Messaging': 'معمارية العلامة التجارية والرسائل',
  // Analytical & research
  'Market & Competitor Analysis': 'تحليل السوق والمنافسين',
  // Business
  'Campaign Planning': 'تخطيط الحملات',
  // Communication
  'Creative Direction & Briefing': 'الإخراج الإبداعي وإعداد الموجزات',
  // Business
  'Brand Consistency Governance': 'حوكمة اتساق العلامة التجارية',
  // Domain knowledge
  'Positioning & Messaging': 'التموضع والرسائل',
  // Analytical & research
  'Customer & Market Insight': 'رؤى العملاء والسوق',
  'Competitive Intelligence': 'استخبارات المنافسين',
  // Business
  'Launch Planning': 'تخطيط الإطلاق',
  // Leadership
  'Sales Enablement & Cross-Functional Leadership': 'تمكين المبيعات والقيادة عبر الفرق',
  // Business
  'Requirements Gathering & Analysis': 'جمع المتطلبات وتحليلها',
  // Domain knowledge
  'Process Mapping & Documentation': 'رسم العمليات وتوثيقها',
  // Analytical & research
  'Data Analysis & Reporting': 'تحليل البيانات والتقارير',
  // Business
  'Business Case & Costing': 'دراسة الحالة التجارية والتسعير',
  // Analytical & research
  'Problem Structuring & Hypothesis Testing': 'هيكلة المشكلات واختبار الفرضيات',
  // Business
  'Financial Analysis & Business Case': 'التحليل المالي ودراسة الحالة التجارية',
  // Communication
  'Executive Communication & Storytelling': 'التواصل مع القيادة وسرد القصص',
  // Analytical & research
  'Research & Benchmarking': 'البحث والمعايير المرجعية',
  // Business
  'Project Delivery Under Tight Deadlines': 'تسليم المشاريع تحت مواعيد نهائية ضيقة',
  'Process Design & Improvement': 'تصميم العمليات وتحسينها',
  // Analytical & research
  'Capacity & Workforce Planning': 'تخطيط القدرة والقوى العاملة',
  // Business
  'Budget & Cost Control': 'ضبط الميزانية والتكلفة',
  // Analytical & research
  'Service Level & KPI Management': 'إدارة مستويات الخدمة ومؤشرات الأداء',
  // Leadership
  'Team Leadership & Scheduling': 'قيادة الفريق والجدولة',
  // Business
  'Vendor & Supplier Management': 'إدارة المزودين والموردين',
  'Project Planning & Scheduling': 'تخطيط المشاريع والجدولة',
  'Budget Management': 'إدارة الميزانية',
  // Analytical & research
  'Risk & Issue Management': 'إدارة المخاطر والمشكلات',
  // Leadership
  'Team Coordination': 'تنسيق الفريق',
  // Business
  'Commercial Awareness & Deal Structuring': 'الوعي التجاري وهيكلة الصفقات',
  'Market & Partnership Development': 'تطوير السوق والشراكات',
  // Analytical & research
  'Business Case & ROI Modelling': 'دراسة الحالة التجارية ونمذجة العائد على الاستثمار',
  // Communication
  'Negotiation': 'المفاوضات',
  // Tooling
  'Salesforce / CRM Management': 'Salesforce / إدارة أنظمة علاقات العملاء',
  // Business
  'Business Model Design & Validation': 'تصميم نموذج العمل والتحقق منه',
  'Financial Management & Cash Flow': 'الإدارة المالية والتدفق النقدي',
  'Sales & Customer Acquisition': 'المبيعات واكتساب العملاء',
  // Leadership
  'Leadership & Hiring': 'القيادة والتوظيف',
  // Communication
  'Negotiation & Supplier Management': 'المفاوضات وإدارة الموردين',
  // Domain knowledge
  'Marketing & Brand Building': 'التسويق وبناء العلامة التجارية',
  // Analytical & research
  'Demand Forecasting & Supply Planning': 'التنبؤ بالطلب وتخطيط التوريد',
  // Business
  'Inventory & Warehouse Management': 'إدارة المخزون والمستودعات',
  'Supplier & Vendor Management': 'إدارة الموردين والمزودين',
  // Domain knowledge
  'Logistics & Distribution': 'الخدمات اللوجستية والتوزيع',
  // Analytical & research
  'Cost & Service Level Trade-offs': 'المقايضة بين التكلفة ومستوى الخدمة',
  'Demand Forecasting': 'التنبؤ بالطلب',
  'Inventory Management (Safety Stock, Reorder Point)': 'إدارة المخزون (المخزون الاحتياطي، نقطة إعادة الطلب)',
  // Communication
  'Cross-Functional Coordination': 'التنسيق عبر الفرق',
  // Business
  'Sourcing & Competitive Tendering': 'التوريد والمناقصات التنافسية',
  'Contract Management & Negotiation': 'إدارة العقود والمفاوضات',
  'Supplier Performance Management': 'إدارة أداء الموردين',
  // Analytical & research
  'Cost Analysis & Savings Tracking': 'تحليل التكلفة وتتبع وفرات التوفير',
  // Tooling
  'Purchase Order & ERP Processes': 'أوامر الشراء وعمليات ERP',
  // Domain knowledge
  'Procurement Policy & Compliance': 'سياسة المشتريات والامتثال',
  'Logistics Coordination & Routing': 'تنسيق الخدمات اللوجستية وتوجيه الشحنات',
  // Tooling
  'Inventory Tracking & Reconciliation': 'تتبّع المخزون ومطابقته',
  'ERP / WMS Systems': 'أنظمة ERP / WMS',
  // Domain knowledge
  'Documentation & Compliance': 'التوثيق والامتثال',
  // Communication
  'Vendor & Carrier Communication': 'التواصل مع المزودين وناقلي الشحن',
  // Analytical & research
  'Problem Resolution Under Time Pressure': 'حل المشكلات تحت ضغط الوقت',
  'Financial Modelling & Forecasting': 'النمذجة المالية والتوقعات',
  // Business
  'Budgeting & Variance Analysis': 'الموازنة وتحليل الفروقات',
  // Analytical & research
  'Financial Statement Analysis': 'تحليل القوائم المالية',
  // Tooling
  'Advanced Excel / Spreadsheet Modelling': 'Excel المتقدم / نمذجة جداول البيانات',
  // Analytical & research
  'Attention to Detail & Data Integrity': 'الاهتمام بالتفاصيل وسلامة البيانات',
  'Financial Statement Preparation': 'إعداد القوائم المالية',
  // Domain knowledge
  'Bookkeeping & General Ledger': 'المحاسبة ودفتر الأستاذ العام',
  // Analytical & research
  'Account Reconciliation': 'مطابقة الحسابات',
  // Domain knowledge
  'Tax & Statutory Compliance': 'الالتزام الضريبي والقانوني',
  'Payroll Processing': 'معالجة كشوف الأجور',
  // Analytical & research
  'Investment Portfolio Construction': 'بناء محفظة الاستثمار',
  'Financial Planning & Modelling': 'التخطيط المالي والنمذجة',
  // Domain knowledge
  'Tax Planning (Personal & Business)': 'التخطيط الضريبي (الشخصي والأعمال)',
  'Retirement & Protection Planning': 'تخطيط التقاعد والحماية',
  // Communication
  'Client Advisory & Communication': 'المشورة والتواصل مع العميل',
  // Domain knowledge
  'Regulatory Compliance & Documentation': 'الامتثال التنظيمي والتوثيق',
  // Analytical & research
  'Financial Modelling & Valuation': 'النمذجة المالية والتقييم',
  // Communication
  'Investment Thesis Writing': 'صياغة أطروحة الاستثمار',
  // Analytical & research
  'Market & Industry Research': 'بحث السوق والقطاع',
  'Risk Assessment': 'تقييم المخاطر',
  // Domain knowledge
  'Tax Legislation & Interpretation': 'تشريعات الضرائب وتفسيرها',
  // Analytical & research
  'Tax Return Preparation & Computation': 'إعداد الإقرار الضريبي وحسابه',
  // Business
  'Tax Planning Strategies': 'استراتيجيات التخطيط الضريبي',
  // Domain knowledge
  'Payroll & Employment Taxation': 'الرواتب وضريبة العمل',
  'Audit & Dispute Representation': 'التمثيل في التدقيق والمنازعات',
  // Analytical & research
  'Cash Flow Forecasting': 'توقعات التدفق النقدي',
  'Liquidity & Working Capital Management': 'إدارة السيولة ورأس المال العامل',
  // Domain knowledge
  'Banking & Payment Operations': 'الخدمات المصرفية وعمليات الدفع',
  'Financial Risk (FX, Counterparty)': 'المخاطر المالية (العملات، الطرف المقابل)',
  // Tooling
  'ERP / Treasury Management Systems': 'أنظمة ERP / إدارة الخزينة',
  // Analytical & research
  'Detail & Control Orientation': 'الاهتمام بالتفاصيل والتوجه الرقابي',
  // Business
  'Pipeline & Deal Management': 'إدارة خط المبيعات والصفقات',
  // Communication
  'Discovery & Qualification': 'الاكتشاف والتأهيل',
  'Consultative Selling & Objection Handling': 'البيع الاستشاري ومعالجة الاعتراضات',
  // Tooling
  'CRM Discipline': 'انضباط استخدام أنظمة CRM',
  // Domain knowledge
  'Product & Market Knowledge': 'معرفة المنتج والسوق',
  // Business
  'Complex Deal Management': 'إدارة الصفقات المعقدة',
  // Communication
  'Multi-Stakeholder Relationship Building': 'بناء العلاقات مع متعدد أصحاب المصلحة',
  // Business
  'Value Selling & ROI Business Cases': 'البيع القائم على القيمة ودراسات الحالة ROI',
  // Communication
  'Negotiation & Contract Management': 'المفاوضات وإدارة العقود',
  // Business
  'Account Planning & Expansion': 'تخطيط الحساب وتوسعه',
  // Tooling
  'CRM Discipline & Forecasting': 'انضباط أنظمة CRM والتوقعات',
  'CRM Administration & Data Governance': 'إدارة أنظمة CRM وحوكمة البيانات',
  // Analytical & research
  'Sales Funnel & Pipeline Analysis': 'تحليل قمع المبيعات وخط الصفقات',
  // Tooling
  'Reporting & Dashboarding': 'التقارير ولوحات المتابعة',
  // Technical
  'Process Automation': 'أتمتة العمليات',
  // Communication
  'Cross-Functional Collaboration': 'التعاون عبر الفرق',
  // Domain knowledge
  'Customer Onboarding & Implementation': 'إدماج العملاء والتنفيذ',
  // Business
  'Success Planning & Business Reviews': 'تخطيط النجاح ومراجعات الأعمال',
  // Analytical & research
  'Account Health & Churn Risk Management': 'صحة الحساب وإدارة مخاطر التسرّب',
  // Communication
  'Stakeholder Relationship Management': 'إدارة علاقات أصحاب المصلحة',
  // Domain knowledge
  'Product Training & Enablement': 'تدريب المنتج والتمكين',
  // Business
  'Renewal & Expansion Strategy': 'استراتيجية التجديد والتوسع',
  // Domain knowledge
  'Sourcing & Boolean Search': 'استقطاب المرشحين والبحث المنطقي (Boolean)',
  // Analytical & research
  'Candidate Assessment & Screening': 'تقييم المرشحين وفرزهم',
  // Communication
  'Interview Coordination': 'تنسيق المقابلات',
  'Candidate Experience Management': 'إدارة تجربة المرشحين',
  // Business
  'Offer Negotiation & Closing': 'التفاوض على العرض وإتمامه',
  // Tooling
  'ATS / Recruitment Software': 'ATS / أنظمة التوظيف',
  // Business
  'Market Salary Benchmarking': 'مقارنة الرواتب بالسوق',
  'Hiring Process Design': 'تصميم عملية التوظيف',
  // Domain knowledge
  'Structured Interviewing & Scorecards': 'المقابلات المنظّمة وبطاقات التقييم',
  'Talent Pipelining & Sourcing Strategy': 'خط المواهب واستراتيجية الاستقطاب',
  // Analytical & research
  'Hiring Metrics & Funnel Analysis': 'مؤشرات التوظيف وتحليل القمع',
  // Domain knowledge
  'Employment Law & Fair Hiring': 'قانون العمل والتوظيف العادل',
  'Employee Relations': 'علاقات الموظفين',
  'Employment Law & Policy Application': 'تطبيق قانون العمل والسياسات',
  // Tooling
  'HRIS & People Data Management': 'أنظمة HRIS وإدارة بيانات الموظفين',
  // Communication
  'Onboarding & Offboarding': 'الإدماج وإنهاء الخدمة',
  // Domain knowledge
  'Confidentiality & Data Handling': 'السرية والتعامل مع البيانات',
  // Communication
  'Policy Documentation': 'توثيق السياسات',
  // Business
  'Strategic Workforce Planning': 'التخطيط الاستراتيجي للقوى العاملة',
  'Organisational Design': 'التصميم التنظيمي',
  // Leadership
  'Performance & Talent Management': 'إدارة الأداء والمواهب',
  'Executive Coaching & Advisory': 'التوجيه والاستشارة للقيادات',
  // Analytical & research
  'People Analytics': 'تحليلات الموارد البشرية',
  'Training Needs Analysis': 'تحليل احتياجات التدريب',
  // Domain knowledge
  'Learning Design & Curriculum Development': 'تصميم التعلم وتطوير المناهج',
  // Communication
  'Facilitation & Presentation': 'التيسير والعرض',
  // Domain knowledge
  'Adult Learning Principles': 'مبادئ تعلّم الكبار',
  // Analytical & research
  'Learning Evaluation & Impact Measurement': 'تقييم التعلّم وقياس الأثر',
  // Tooling
  'Content & Material Development': 'تطوير المحتوى والمواد',
  // Analytical & research
  'Compensation Benchmarking & Market Pricing': 'مقارنة التعويضات وتحديد التسعير السوقي',
  // Business
  'Salary Structure Design': 'تصميم هيكل الرواتب',
  // Analytical & research
  'Total Rewards Cost Modelling': 'نمذجة تكلفة الحزمة الشاملة',
  'Pay Equity Analysis': 'تحليل المساواة في الأجور',
  // Domain knowledge
  'Payroll & Benefits Administration': 'إدارة الأجور والمزايا',
  // Communication
  'Employee Communication': 'التواصل مع الموظفين',
  // Domain knowledge
  'Payroll & People Process Administration': 'إدارة كشوف الأجور وعمليات الموارد البشرية',
  // Tooling
  'HRIS Administration & Data Quality': 'إدارة أنظمة HRIS وجودة البيانات',
  // Domain knowledge
  'Contracts & Document Management': 'إدارة العقود والوثائق',
  // Analytical & research
  'Reporting & Data Accuracy': 'التقارير ودقة البيانات',
  // Business
  'Vendor & Provider Management': 'إدارة المزودين ومقدمي الخدمة',
  // Analytical & research
  'Attention to Detail': 'الاهتمام بالتفاصيل',
  'People Data & HR Reporting': 'بيانات الموظفين وتقارير الموارد البشرية',
  'Workforce & Attrition Analysis': 'تحليل القوى العاملة ومعدلات المغادرة',
  'Survey & Engagement Analysis': 'تحليل الاستبانات والتفاعل الوظيفي',
  // Communication
  'Data Visualization & Storytelling': 'تصور البيانات وسرد القصص',
  // Analytical & research
  'Data Quality & Validation': 'جودة البيانات والتحقق منها',
  // Domain knowledge
  'Clinical Assessment & Nursing Care': 'التقييم السريري ورعاية التمريض',
  // Analytical & research
  'Patient Assessment & Monitoring': 'تقييم المرضى ومتابعتهم',
  // Domain knowledge
  'Medication Administration & Pharmacology': 'إدارة الأدوية والعامل الدوائي',
  // Communication
  'Clinical Documentation & Handover': 'التوثيق السريري وتسليم المناوبات',
  // Domain knowledge
  'Infection Control & Health & Safety': 'مكافحة العدوى والسلامة والصحة',
  // Communication
  'Interprofessional Communication': 'التواصل بين التخصصات',
  // Domain knowledge
  'Clinical Procedures & Vital Signs': 'الإجراءات السريرية والعلامات الحيوية',
  'Medical Terminology': 'المصطلحات الطبية',
  // Tooling
  'EHR / Medical Records Management': 'إدارة EHR / السجلات الطبية',
  // Domain knowledge
  'Infection Control & Safety': 'مكافحة العدوى والسلامة',
  // Communication
  'Patient Communication': 'التواصل مع المرضى',
  // Business
  'Appointment & Referral Coordination': 'تنسيق المواعيد والإحالات',
  'Healthcare Operations & Administration': 'العمليات والإدارة في الرعاية الصحية',
  'Patient Scheduling & Flow Management': 'جدولة المرضى وإدارة تدفقهم',
  // Domain knowledge
  'Medical Records & Health Information Management': 'إدارة السجلات الطبية والمعلومات الصحية',
  'Healthcare Compliance & Accreditation': 'الامتثال والاعتماد في الرعاية الصحية',
  // Communication
  'Service Quality & Patient Experience': 'جودة الخدمة وتجربة المريض',
  // Business
  'Health Insurance & Billing Processes': 'التأمين الصحي وفواترة الخدمات',
  // Domain knowledge
  'Dispensing & Prescription Processing': 'صرف الأدوية ومعالجة الوصفات',
  // Business
  'Pharmaceutical Stock & Inventory Control': 'مخزون الأدوية وضبط المخزون',
  // Technical
  'Compounding & Dosage Calculation': 'التحضير الصيدلاني وحساب الجرعات',
  // Communication
  'Medicine Information & Patient Advice': 'معلومات الأدوية وإرشاد المرضى',
  // Domain knowledge
  'Legal & Regulatory Requirements': 'المتطلبات القانونية والتنظيمية',
  // Analytical & research
  'Record Keeping & Audit Readiness': 'حفظ السجلات والجهوزية للتدقيق',
  'Epidemiology': 'علم الأوبئة',
  // Domain knowledge
  'Public Health Surveillance Systems': 'أنظمة رصد الصحة العامة',
  // Analytical & research
  'Health Data Analysis & Reporting': 'تحليل بيانات الصحة والتقارير',
  'Programme Evaluation': 'تقييم البرامج',
  // Communication
  'Policy Briefing & Communication': 'الإحاطة بالسياسات والتواصل',
  // Domain knowledge
  'Curriculum & Lesson Planning': 'تخطيط المناهج والدروس',
  'Classroom Management': 'إدارة الصف',
  // Analytical & research
  'Assessment & Feedback': 'التقييم والتغذية الراجعة',
  // Domain knowledge
  'Differentiated & Inclusive Teaching': 'التعليم المتمايز والشامل',
  'Subject Knowledge & Pedagogy': 'المعرفة بالمادة والمناهج التعليمية',
  // Communication
  'Parent & Carer Communication': 'التواصل مع أولياء الأمور ومقدمي الرعاية',
  // Domain knowledge
  'Subject Specialist Knowledge': 'المعرفة المتخصصة في المادة',
  // Analytical & research
  'Assessment for Learning': 'التقييم لأغراض التعلم',
  // Domain knowledge
  'Exam & Qualification Preparation': 'التحضير للامتحانات والشهادات',
  'Safeguarding & Pastoral Care': 'الحماية والرعاية الاجتماعية المدرسية',
  'SEN Assessment & Provision Planning': 'تقييم الاحتياجات الخاصة وتخطيط برامج الدعم',
  'Inclusive & Differentiated Teaching': 'التعليم الشامل والمتمايز',
  // Business
  'Individual Education Plan Management': 'إدارة الخطة التعليمية الفردية',
  // Domain knowledge
  'Behaviour Support & Classroom Management': 'دعم السلوك وإدارة الصف',
  // Communication
  'Multi-Agency Working': 'العمل مع تعدد الجهات',
  // Domain knowledge
  'Learning Design & Curriculum Architecture': 'تصميم التعلم وبنية المناهج',
  'Learning Objectives & Bloom’s Taxonomy': 'أهداف التعلم وتصنيف بلوم',
  // Analytical & research
  'Assessment Design': 'تصميم التقييم',
  // Domain knowledge
  'Subject Matter Expertise in a Domain': 'الخبرة بالمادة في مجال محدد',
  'Accreditation & Standards Alignment': 'مطابقة الاعتماد والمعايير',
  // Communication
  'Stakeholder & Expert Review': 'مراجعة أصحاب المصلحة والخبراء',
  // Tooling
  'Training Material Development': 'تطوير المواد التدريبية',
  // Domain knowledge
  'Practical Exercise Design': 'تصميم التمارين العملية',
  // Communication
  'Group Dynamics & Difficult Participants': 'ديناميكيات المجموعة والمشاركون الصعبون',
  // Analytical & research
  'Assessment of Learning Outcomes': 'تقييم نواتج التعلم',
  // Domain knowledge
  'Legal Document Preparation': 'إعداد الوثائق القانونية',
  // Analytical & research
  'Legal Research & Citation': 'البحث القانوني والإسناد',
  // Business
  'Case & Matter Management': 'إدارة القضايا والملفات',
  // Domain knowledge
  'Conveyancing / Matter Documentation': 'توثيق نقل الملكية / الملفات',
  'Confidentiality & Professional Conduct': 'السرية والسلوك المهني',
  // Communication
  'Diary & Client Liaison Support': 'دعم المواعيد والعلاقة مع العميل',
  // Analytical & research
  'Legal Research & Case Analysis': 'البحث القانوني وتحليل القضايا',
  // Domain knowledge
  'Document Preparation & Disclosure': 'إعداد الوثائق والإفصاح',
  'Legal Citation & Precedent Analysis': 'الإسناد القانوني وتحليل السوابق',
  // Communication
  'Client Liaison & Professional Conduct': 'العلاقة مع العميل والسلوك المهني',
  // Business
  'Due Diligence & File Management': 'العناية الواجبة وإدارة الملفات',
  // Domain knowledge
  'Contract Drafting & Interpretation': 'صياغة العقود وتفسيرها',
  // Business
  'Commercial Awareness & Risk Assessment': 'الوعي التجاري وتقييم المخاطر',
  // Tooling
  'Contract Lifecycle Management': 'إدارة دورة حياة العقد',
  // Analytical & research
  'Legal Research & Precedent Analysis': 'البحث القانوني وتحليل السوابق',
  // Communication
  'Cross-Functional Business Partnership': 'الشراكة التجارية عبر الفرق',
  // Domain knowledge
  'Regulatory Requirements Interpretation': 'تفسير المتطلبات التنظيمية',
  'Control Design & Testing': 'تصميم الضوابط واختبارها',
  // Analytical & research
  'Investigation & Root Cause Analysis': 'التحقيق وتحليل السبب الجذري',
  // Communication
  'Regulatory Engagement': 'التفاعل مع الجهات التنظيمية',
  // Analytical & research
  'Risk Identification & Assessment': 'تحديد المخاطر وتقييمها',
  // Business
  'Risk Register & Governance': 'سجل المخاطر والحوكمة',
  // Analytical & research
  'Scenario & Stress Testing': 'اختبار السيناريوهات والإجهاد',
  'Financial Risk Analysis': 'تحليل المخاطر المالية',
  // Domain knowledge
  'Bookkeeping & Ledger Maintenance': 'المحاسبة وصيانة دفتر الأستاذ',
  // Analytical & research
  'Bank & Account Reconciliation': 'مطابقة الحسابات البنكية',
  // Business
  'Invoice & Payment Processing': 'معالجة الفواتير والمدفوعات',
  // Domain knowledge
  'Confidentiality': 'السرية',
  'Audit Evidence & Working Papers': 'أدلة التدقيق وأوراق العمل',
  'Internal Controls Testing': 'اختبار الضوابط الداخلية',
  // Communication
  'Documentation & Review Standards': 'معايير التوثيق والمراجعة',
  // Business
  'Time Management & Deadline Discipline': 'إدارة الوقت والانضباط في الالتزام بالمواعيد',
  // Technical
  'Mechanical Design & CAD': 'التصميم الميكانيكي و CAD',
  // Analytical & research
  'Engineering Calculations & Mechanics': 'الحسابات الهندسية والميكانيكا',
  // Domain knowledge
  'Technical Drawing & Documentation': 'الرسم الفني والتوثيق',
  'Materials & Manufacturing Processes': 'المواد وعمليات التصنيع',
  // Technical
  'FEA & Simulation': 'FEA والمحاكاة',
  // Domain knowledge
  'Design for Manufacture & Assembly': 'التصميم من أجل التصنيع والتجميع',
  // Analytical & research
  'Structural Analysis & Design': 'التحليل والتصميم الإنشائي',
  // Domain knowledge
  'Engineering Calculations & Codes': 'الحسابات الهندسية وأكواد البناء',
  'Construction Methods & Site Operations': 'أساليب التنفيذ وعمليات الموقع',
  // Business
  'Project Management & Cost Awareness': 'إدارة المشاريع والوعي بالتكلفة',
  // Domain knowledge
  'Health & Safety on Site': 'الصحة والسلامة في الموقع',
  // Technical
  'Electrical System Design': 'تصميم الأنظمة الكهربائية',
  // Analytical & research
  'Circuit Analysis & Design': 'تحليل الدوائر وتصميمها',
  // Domain knowledge
  'Power Distribution & Protection': 'توزيع الطاقة والحماية',
  // Technical
  'Controls & Instrumentation': 'التحكم وأجهزة القياس',
  // Domain knowledge
  'Electrical Safety & Codes': 'السلامة الكهربائية وأكواد البناء',
  'Testing, Commissioning & Troubleshooting': 'الاختبار والتشغيل التجريبي ومعالجة الأعطال',
  'Lean / Six Sigma Methodology': 'منهجية Lean / Six Sigma',
  // Analytical & research
  'Statistical Process Control': 'التحكم الإحصائي في العمليات',
  // Business
  'Production Planning & Line Balancing': 'تخطيط الإنتاج وموازنة خط الإنتاج',
  // Technical
  'Tooling & Fixture Design': 'تصميم القوالب والتثبيتات',
  // Analytical & research
  'Root Cause Analysis & Troubleshooting': 'تحليل السبب الجذري ومعالجة الأعطال',
  // Domain knowledge
  'Quality Management Systems (ISO 9001)': 'أنظمة إدارة الجودة (ISO 9001)',
  // Analytical & research
  'Test Planning & Validation': 'تخطيط الاختبار والتحقق',
  'Root Cause Analysis (8D, Fishbone)': 'تحليل السبب الجذري (8D، مخطط عظمة السمكة)',
  // Domain knowledge
  'Corrective & Preventive Action': 'الإجراءات التصحيحية والوقائية',
  'Regulatory & Standards Compliance': 'الامتثال التنظيمي والمعايير',
  'Architectural Design & Drafting': 'التصميم المعماري والرسم',
  'Building Technology & Construction': 'تقنيات البناء والإنشاءات',
  // Tooling
  'Design Software (Revit / AutoCAD)': 'برامج التصميم (Revit / AutoCAD)',
  // Domain knowledge
  'Building Regulations & Planning': 'أنظمة البناء والتخطيط',
  'Spatial Design & Visualisation': 'التصميم المكاني والتصور',
  // Communication
  'Project Coordination': 'تنسيق المشاريع',

  // --- Preferred skills ---
  // Technical
  'Next.js': 'Next.js',
  // Tooling
  'Tailwind CSS': 'Tailwind CSS',
  'Testing (Jest/Playwright)': 'الاختبار (Jest/Playwright)',
  'CI/CD Pipelines': 'خطوط نشر CI/CD',
  // Domain knowledge
  'Accessibility (a11y)': 'إتاحة الوصول (a11y)',
  // Tooling
  'Docker & Containers': 'Docker والحاويات',
  'PostgreSQL / Prisma': 'PostgreSQL / Prisma',
  'Cloud Platforms (AWS/GCP)': 'منصات السحابة (AWS/GCP)',
  // Technical
  'Redis Caching': 'التخزين المؤقت في Redis',
  // Analytical & research
  'System Design': 'تصميم الأنظمة',
  // Tooling
  'Agile & Scrum Methodologies': 'منهجيات Agile و Scrum',
  'Automated Testing (Detox / XCUITest)': 'الاختبار الآلي (Detox / XCUITest)',
  // Technical
  'Push Notifications & Deep Linking': 'الإشعارات الفورية والروابط العميقة',
  'Performance & Load Testing': 'اختبار الأداء والحِمل',
  // Domain knowledge
  'Accessibility Testing': 'اختبار إتاحة الوصول',
  // Analytical & research
  'Non-Functional Requirements': 'المتطلبات غير الوظيفية',
  // Technical
  'Kubernetes': 'Kubernetes',
  'Go / Python for Automation': 'Go / Python للأتمتة',
  // Analytical & research
  'Chaos Engineering': 'هندسة الفوضى',
  // Tooling
  'Docker & Kubernetes': 'Docker و Kubernetes',
  'MLOps (MLflow, Weights & Biases)': 'MLOps (MLflow, Weights & Biases)',
  'Cloud AI Services (GCP Vertex / AWS Bedrock)': 'خدمات الذكاء الاصطناعي السحابية (GCP Vertex / AWS Bedrock)',
  // Technical
  'Model Quantization & Optimization': 'ضغط النماذج وتحسينها',
  'Python / Bash Scripting': 'البرمجة النصية بـ Python / Bash',
  // Business
  'Cost Optimization (FinOps)': 'تحسين التكلفة (FinOps)',
  // Tooling
  'Cloud Security (AWS Security Hub)': 'أمن السحابة (AWS Security Hub)',
  'Penetration Testing (Wireshark, Burp Suite)': 'اختبار الاختراق (Wireshark, Burp Suite)',
  // Domain knowledge
  'Identity & Access Management (IAM)': 'إدارة الهوية والوصول (IAM)',
  // Technical
  'Pandas & NumPy': 'Pandas و NumPy',
  // Analytical & research
  'A/B Testing Methodology': 'منهجية اختبار A/B',
  // Tooling
  'Data Warehousing (BigQuery/Snowflake)': 'مستودعات البيانات (BigQuery/Snowflake)',
  // Business
  'Stakeholder Management': 'إدارة أصحاب المصلحة',
  // Analytical & research
  'Causal Inference': 'الاستدلال السببي',
  'Bayesian Methods': 'الأساليب البايزية',
  // Technical
  'Deep Learning (PyTorch)': 'التعلم العميق (PyTorch)',
  // Tooling
  'Airflow / Orchestration': 'Airflow / التنسيق',
  'Cloud Warehousing (BigQuery/Snowflake)': 'المستودعات السحابية (BigQuery/Snowflake)',
  'Power BI / Tableau Administration': 'إدارة Power BI / Tableau',
  // Communication
  'Presentation & Storytelling': 'العرض وسرد القصص',
  // Domain knowledge
  'ISACA CISA Preparation': 'التحضير لشهادة ISACA CISA',
  // Communication
  'Security Awareness Training': 'تدريب الوعي الأمني',
  // Technical
  'HTML & CSS Basics': 'أساسيات HTML و CSS',
  // Tooling
  'Motion & Micro-interactions': 'الحركة والتفاعلات الدقيقة',
  // Analytical & research
  'Information Architecture': 'المعمارية المعلوماتية',
  'Product Analytics': 'تحليلات المنتج',
  // Tooling
  'Figma': 'Figma',
  'Motion Graphics (After Effects)': 'الموشن جرافيك (After Effects)',
  'Web & Social Formats': 'صيغ الويب ومنصات التواصل',
  // Domain knowledge
  'Packaging Design': 'تصميم التغليف',
  // Tooling
  '3D Animation (Blender / Cinema 4D)': 'الرسوم ثلاثية الأبعاد (Blender / Cinema 4D)',
  'Lottie & Web Animation': 'Lottie ورسوم الويب المتحركة',
  // Domain knowledge
  'Subtitling & Accessibility': 'الترجمة النصية وإتاحة الوصول',
  // Analytical & research
  'SQL for Product Metrics': 'SQL لمؤشرات المنتج',
  // Tooling
  'UI/UX Prototyping (Figma)': 'النماذج الأولية للواجهة وتجربة المستخدم (Figma)',
  // Business
  'Go-to-Market Execution': 'تنفيذ خطة الوصول إلى السوق',
  'Change Management': 'إدارة التغيير',
  // Communication
  'Governance & Reporting': 'الحوكمة والتقارير',
  // Business
  'Business Case Development': 'تطوير دراسة الحالة التجارية',
  // Tooling
  'Marketing Analytics (GA4, Mixpanel)': 'تحليلات التسويق (GA4, Mixpanel)',
  // Domain knowledge
  'Content Strategy': 'استراتيجية المحتوى',
  'SEO Fundamentals': 'أساسيات تحسين محركات البحث',
  // Tooling
  'Marketing Automation': 'أتمتة التسويق',
  // Communication
  'Interviewing & Thought Leadership': 'المقابلات وقيادة الفكر',
  // Tooling
  'Short-form Video Editing': 'مونتاج الفيديو القصير',
  // Business
  'Influencer & Partner Outreach': 'التواصل مع المؤثرين والشركاء',
  // Tooling
  'Canva': 'Canva',
  'Brand Analytics & Research': 'تحليلات العلامة التجارية والبحث',
  // Analytical & research
  'Brand Measurement': 'قياس العلامة التجارية',
  // Domain knowledge
  'Customer Research & Interviews': 'بحث العملاء والمقابلات',
  'Industry & Sector Expertise': 'الخبرة بالقطاع والصناعة',
  'Lean / Six Sigma': 'Lean / Six Sigma',
  // Tooling
  'ERP Systems (SAP, NetSuite)': 'أنظمة ERP (SAP, NetSuite)',
  // Domain knowledge
  'Contracts & Procurement': 'العقود والمشتريات',
  // Communication
  'Presentation & Reporting': 'العرض والتقارير',
  // Analytical & research
  'Financial Modelling': 'النمذجة المالية',
  // Business
  'Pricing Strategy': 'استراتيجية التسعير',
  'Freelance & Contract Work': 'العمل الحر والمشاريع التعاقدية',
  // Domain knowledge
  'Investment & Funding Basics': 'أساسيات الاستثمار والتمويل',
  // Business
  'Project Management': 'إدارة المشاريع',
  // Domain knowledge
  'Procurement & Contracts': 'المشتريات والعقود',
  // Tooling
  'Power BI': 'Power BI',
  // Domain knowledge
  'Supply Chain Planning (S&OP)': 'تخطيط سلسلة التوريد (S&OP)',
  // Analytical & research
  'Statistics & Forecasting': 'الإحصاء والتوقعات',
  // Domain knowledge
  'Supply Chain & Logistics': 'سلسلة التوريد والخدمات اللوجستية',
  // Tooling
  'Excel': 'Excel',
  // Domain knowledge
  'Import/Export & Customs Basics': 'أساسيات الاستيراد والتصدير والجمارك',
  'Audit Support': 'دعم التدقيق',
  'Estate & Trust Coordination': 'تنسيق العقارات والأوقاف',
  'Insurance & Risk Analysis': 'التأمين وتحليل المخاطر',
  // Ways of working
  'Behavioural Coaching': 'التوجيه السلوكي',
  // Domain knowledge
  'International Tax (Transfer Pricing)': 'الضريبة الدولية (تسعير التحويل)',
  'Trust & Estate Tax': 'ضريبة العقارات والأوقاف',
  'Debt & Financing Instruments': 'أدوات الدين والتمويل',
  // Communication
  'Email & Outreach Writing': 'كتابة البريد ورسائل التواصل',
  // Business
  'Account Mapping & Territory Planning': 'تخطيط الحسابات والقطاعات',
  // Domain knowledge
  'Industry & Domain Expertise': 'الخبرة بالقطاع والمجال',
  // Analytical & research
  'Financial Modelling (ROI Cases)': 'النمذجة المالية (حالات ROI)',
  // Communication
  'Executive Presentation': 'العرض أمام القيادات',
  // Tooling
  'Business Intelligence Tools (Tableau, Looker)': 'أدوات ذكاء الأعمال (Tableau, Looker)',
  // Domain knowledge
  'Marketing Attribution': 'إسناد التسويق',
  // Technical
  'Scripting & Automation (Python / JS)': 'البرمجة النصية والأتمتة (Python / JS)',
  // Tooling
  'CRM & Customer Data Platforms': 'منصات CRM وبيانات العملاء',
  // Analytical & research
  'Product Usage Analytics': 'تحليلات استخدام المنتج',
  // Business
  'Employer Branding & Social Recruiting': 'هوية صاحب العمل والتوظيف عبر القنوات الاجتماعية',
  // Tooling
  'HRIS / ATS Administration': 'إدارة أنظمة HRIS / ATS',
  // Business
  'Workforce Planning': 'تخطيط القوى العاملة',
  'Employer Branding': 'هوية صاحب العمل',
  // Domain knowledge
  'DEI & Inclusive Hiring Practices': 'ممارسات التنوع والشمول والتوظيف العادل',
  // Business
  'Compensation & Benefits Administration': 'إدارة التعويضات والمزايا',
  // Domain knowledge
  'Workplace Investigations': 'التحقيقات في بيئة العمل',
  // Analytical & research
  'Employee Engagement Measurement': 'قياس تفاعل الموظفين',
  // Business
  'Compensation & Benefits Strategy': 'استراتيجية التعويضات والمزايا',
  // Leadership
  'Leadership Development': 'تطوير القيادات',
  // Business
  'Commercial Acumen': 'الفهم التجاري',
  // Leadership
  'Coaching & Mentoring': 'التوجيه والإرشاد',
  // Tooling
  'LMS Administration': 'إدارة أنظمة التعلم LMS',
  // Business
  'Job Evaluation Methodology': 'منهجية تقييم الوظائف',
  // Domain knowledge
  'Emergency & Critical Care': 'الرعاية الطارئة والحرجة',
  'Paediatric & Maternity Care': 'رعاية الأطفال والولادة',
  // Analytical & research
  'Clinical Audit & Quality Improvement': 'التدقيق السريحي وتحسين الجودة',
  // Domain knowledge
  'Phlebotomy': 'سحب الدم',
  'Basic ECG': 'أساسيات تخطيط القلب',
  // Business
  'Medical Billing & Coding Basics': 'أساسيات الفوترة والرموز الطبية',
  // Leadership
  'Staff Coordination & Rota Management': 'تنسيق الموظفين وجداول المناوبات',
  // Tooling
  'Practice Management Systems': 'أنظمة إدارة العيادات',
  // Domain knowledge
  'Clinical Pharmacy Basics': 'أساسيات الصيدلة السريرية',
  // Business
  'Inventory & Supply Chain': 'المخزون وسلسلة التوريد',
  // Domain knowledge
  'Primary Care & Community Pharmacy': 'الرعاية الأولية والصيدلة المجتمعية',
  // Technical
  'R / Python for Data Analysis': 'R / Python لتحليل البيانات',
  // Business
  'Health Economics Basics': 'أساسيات اقتصاد الصحة',
  // Domain knowledge
  'Behaviour Management Strategies': 'استراتيجيات إدارة السلوك',
  // Tooling
  'Educational Technology': 'التقنيات التعليمية',
  // Domain knowledge
  'Special Educational Needs Support': 'دعم الاحتياجات التعليمية الخاصة',
  'Alternative Communication Methods': 'أساليب التواصل البديل',
  'Sensory and Occupational Strategies': 'استراتيجيات الحواس والعلاج الوظيفي',
  // Communication
  'Content Editing & Copywriting': 'تحرير المحتوى وكتابة النصوص',
  // Leadership
  'Coaching & Feedback': 'التوجيه والتغذية الراجعة',
  // Domain knowledge
  'Legal Citation Standards (Bluebook / OSCOLA)': 'معايير الإسناد القانوني (Bluebook / OSCOLA)',
  // Tooling
  'Transcription & Document Review': 'النسخ والمراجعة الوثائق',
  'Litigation Support Software': 'برمجيات دعم التقاضي',
  // Domain knowledge
  'Corporate Transaction Support': 'دعم المعاملات المؤسسية',
  'Data & Privacy Agreement Management': 'إدارة اتفاقيات البيانات والخصوصية',
  'Public Procurement Rules': 'قواعد الشراء العام',
  'GDPR / Privacy Compliance': 'امتثال GDPR والخصوصية',
  'Financial Crime Prevention': 'منع الجرائم المالية',
  'Insurance & Transfer Risk': 'مخاطر التأمين والتحويل',
  'Controls & Testing': 'الضوابط والاختبار',
  'Basic Tax Compliance': 'الامتثال الضريبي الأساسي',
  // Tooling
  'Accounts Software': 'برامج المحاسبة',
  'Product Lifecycle Management': 'إدارة دورة حياة المنتج',
  // Technical
  'Automation & Robotics': 'الأتمتة والروبوتات',
  // Domain knowledge
  'Geotechnical Engineering': 'الهندسة الجيوتقنية',
  // Tooling
  'BIM & Digital Construction': 'BIM والبناء الرقمي',
  // Domain knowledge
  'Environmental Impact Assessment': 'تقييم الأثر البيئي',
  // Technical
  'PLC / SCADA Programming': 'برمجة PLC / SCADA',
  // Domain knowledge
  'Renewable Energy Systems': 'أنظمة الطاقة المتجددة',
  // Tooling
  'CAD / CAM': 'CAD / CAM',
  // Domain knowledge
  'Ergonomics & Workplace Design': 'الإرجونوميا وتصميم بيئة العمل',
  // Business
  'Supplier Quality Management': 'إدارة جودة الموردين',
  // Domain knowledge
  'Sustainable Design & Energy Modelling': 'التصميم المستدام ونمذجة الطاقة',
  'Interior Architecture': 'العمارة الداخلية',

  // --- Entry path steps ---
  // Technology & Software
  'Ship small client-side features end to end, from data fetch to rendered UI': 'سلّم ميزات صغيرة على جانب العميل من طرفها إلى طرف، من جلب البيانات إلى واجهة المستخدم المعروضة.',
  'Build a personal project and publish it with a live URL': 'ابنِ مشروعاً شخصياً وانشره برابط يعمل فعلياً.',
  'Build a small CRUD application with a real database behind it': 'ابنِ تطبيق CRUD صغيراً مدعوماً بقاعدة بيانات حقيقية.',
  'Deploy it to a free-tier host and document the API': 'انشره على مستضيف مجاني ووثّق واجهة برمجة التطبيقات.',
  'Complete a structured programming course and build two small projects': 'أكمل دورة برمجة منظّمة وابنِ مشروعين صغيرين.',
  'Contribute to an open-source project and get a change merged': 'اساهم في مشروع مفتوح المصدر واحصل على دمج أحد تغييراتك.',
  'Ship one small app to a store and iterate on its reviews': 'انشر تطبيقاً صغيراً على متجر وطوره بناءً على تقييمات المستخدمين.',
  'Rebuild a feature of an app you use and publish it': 'أعد بناء ميزة في تطبيق تستخدمه وانشرها.',
  'Write manual test cases for a real product and log real bugs': 'اكتب حالات اختبار يدوية لمنتج حقيقي وسجّل أخطاء فعلية.',
  'Automate a small suite and show the coverage gain': 'أتمت مجموعة اختبارات صغيرة وأظهر نسبة التغطية الجديدة.',
  'Run infrastructure in production and carry the pager for a small service': 'شغّل البنية التحتية في بيئة الإنتاج وتولّى نوبة الاستجابة لخدمة صغيرة.',
  'Automate one recurring manual operation end to end': 'أتمت عملية يدوية متكررة من طرفها إلى طرف.',
  'Build a complete Kaggle-style project with proper validation': 'ابنِ مشروعاً متكاملاً على نمط Kaggle مع تحقق سليم.',
  'Ship a small model behind an API others can call': 'انشر نموذجاً صغيراً خلف واجهة برمجة تطبيقات يمكن للآخرين استدعاؤها.',
  'Deploy a real application with a scripted, repeatable pipeline': 'انشر تطبيقاً حقيقياً عبر خط نشر مبرمج وقابل للتكرار.',
  'Automate an entire environment from a single command': 'أتمت بيئة كاملة بأمر واحد.',
  // Security & Compliance
  'Build a home lab and detect a simulated attack end to end': 'ابنِ مختبراً منزلياً واكتشف هجوماً محاكى من طرفها إلى طرف.',
  'Complete a security fundamentals certification and apply it in a lab': 'أكمل شهادة في أساسيات الأمن وطبّقها في مختبر.',
  // Data & Analytics
  'Complete a SQL-for-analytics course and analyse a public dataset': 'أكمل دورة SQL للتحليلات وحلّل مجموعة بيانات عامة.',
  'Publish a portfolio of two analyses with written conclusions': 'انشر محفظة من تحليلين مع استنتاجات مكتوبة.',
  'Complete a statistics-for-applied-work course and reproduce one published study': 'أكمل دورة إحصاء للتطبيقات العملية وأعد إنتاج دراسة منشورة.',
  'Publish two analyses or modelling projects with rigorous write-ups': 'انشر تحليلين أو مشروعَي نمذجة مع كتابات منهجية محكمة.',
  'Build a dbt project on a public dataset with documented metrics': 'ابنِ مشروع dbt على مجموعة بيانات عامة مع توثيق المؤشرات.',
  'Take ownership of one team metric definition': 'تحمّل مسؤولية تعريف مؤشر واحد لدى الفريق.',
  'Build one dashboard for a real organisation or a public dataset': 'ابنِ لوحة متابعة واحدة لمؤسسة حقيقية أو لمجموعة بيانات عامة.',
  'Document every metric you use and why it is correct': 'وثّق كل مؤشر تستخدمه ولماذا هو صحيح.',
  // Security & Compliance
  'Complete a hands-on security certification and build a lab': 'أكمل شهادة أمنية عملية وابنِ مختبراً.',
  'Contribute security fixes to an open-source project': 'اساهم بإصلاحات أمنية في مشروع مفتوح المصدر.',
  'Work in an IT or assurance function and study for CISA': 'اعمل في وحدة تقنية معلومات أو ضمان وادرس لشهادة CISA.',
  'Complete a control assessment of a system you know well': 'أكمل تقييم ضوابط لنظام تعرفه جيداً.',
  // Design & Creative
  'Redesign three real screens and document the reasoning': 'أعد تصميم ثلاث شاشات حقيقية ووثّق مبرراتك.',
  'Run five moderated usability tests and write the findings': 'نفّذ خمس اختبارات قابلية استخدام بإشراف وأكتب النتائج.',
  'Redesign a real product flow and document the research behind it': 'أعد تصميم تدفق منتج حقيقي ووثّق البحث الذي قام عليه.',
  'Ship a small side project and write up the design decisions': 'انشر مشروعاً جانبياً صغيراً واكتب القرارات التصميمية.',
  'Design three briefs per week and build a portfolio from them': 'صمم ثلاثة موجزات أسبوعياً وابنِ محفظة أعمال منها.',
  'Learn one production tool deeply rather than five shallowly': 'تعلّم أداة إنتاج واحدة بعمق بدل خمس بشكل سطحي.',
  'Rebrand a local business as a spec project and document it': 'أعد علامة تجارية لعمل محلي كمشروع مواصفات ووثّقه.',
  'Study identity systems and recreate them precisely': 'ادرس أنظمة الهوية وأعد إنتاجها بدقة.',
  'Recreate a well-known commercial frame by frame as a study': 'أعد إنتاج إطار تجاري معروف إطاراً بإطار كدراسة.',
  'Publish a showreel of five pieces with sound design': 'انشر شوريل من خمسة أعمال مع تصميم صوتي.',
  // Product & Leadership
  'Run discovery on a real product and write up what you learned': 'نفّذ مرحلة اكتشاف على منتج حقيقي واكتب ما تعلمته.',
  'Own a small product surface as an internal project': 'تحمّل مسؤولية واجهة منتج صغيرة كمشروع داخلي.',
  'Own the backlog for one small team for a full quarter': 'تحمّل مسؤولية قائمة أعمال فريق صغير لربع سنة كامل.',
  'Get certified as a Scrum product owner and apply it on a real team': 'احصل على شهادة كمالك منتج Scrum وطبّقها مع فريق حقيقي.',
  'Coordinate a multi-team internal initiative with a real deadline': 'نسّق مبادرة داخلية متعددة الفرق بموعد نهائي حقيقي.',
  'Earn a project management certification and apply it on a live programme': 'احصل على شهادة في إدارة المشاريع وطبّقها على برنامج حيّ.',
  // Marketing & Growth
  'Run paid campaigns for a small business or your own product': 'أدر حملات مدفوعة لعمل صغير أو لمنتجك الخاص.',
  'Take responsibility for one channel and its budget and targets': 'تحمّل مسؤولية قناة واحدة وميزانيتها وأهدافها.',
  'Run small paid campaigns for a business and track the results': 'أدر حملات مدفوعة صغيرة لعمل تجاري وتتبّع النتائج.',
  'Get certified on one ad platform and apply it to a real budget': 'احصل على شهادة في منصة إعلانات واحدة وطبّقها على ميزانية حقيقية.',
  'Run a technical and content audit of a site you use and publish it': 'أجرِ تدقيقاً تقنياً ومحتوى لموقع تستخدمه وانشره.',
  'Build a small site and grow its organic traffic from zero': 'ابنِ موقعاً صغيراً بمحتوى متكامل ونمِّ زياراته العضوية من الصفر.',
  'Write and publish regularly on a topic you know': 'اكتب وانشر بانتظام في موضوع تتقنه.',
  'Build a portfolio by contributing to credible publications': 'ابنِ محفظة أعمال بالمساهمة في منشورات موثوقة.',
  'Grow one account in a niche you care about and document it': 'نمِّ حساباً واحداً في تخصص يهمك ووثّق ذلك.',
  'Take over a community and respond to people every day': 'تحمّل مسؤولية مجتمع والرد على الناس كل يوم.',
  'Write a positioning and messaging document for a real brand': 'اكتب وثيقة تموضع ورسائل لعلامة تجارية حقيقية.',
  'Run brand research and present the findings': 'أجرِ بحثاً في العلامة التجارية وقدّم النتائج.',
  // Product & Leadership
  'Own positioning and messaging for one product line': 'تحمّل مسؤولية التموضع والرسائل لخط منتجات واحد.',
  'Support launches and build the enablement kit': 'ادعم إطلاقات المنتجات وابنِ حزمة التمكين.',
  // Business
  'Document and improve a real process you work in': 'وثّق وحسّن عملية حقيقية تعمل ضمنها.',
  'Build a case study mapping a process from problem to outcome': 'ابنِ دراسة حالة تربط عملية من المشكلة إلى النتيجة.',
  'Work in a consulting or corporate strategy team and support a live engagement': 'اعمل في فريق استشارات أو استراتيجية مؤسسية وادعم مهمة حيّة.',
  'Do a rigorous case study on a public company': 'أجرِ دراسة حالة محكمة على شركة مدرجة.',
  'Take responsibility for one operational metric and improve it': 'تحمّل مسؤولية مؤشر تشغيلي واحد وحسّنه.',
  'Join an operations team and lead one improvement cycle': 'انضم إلى فريق عمليات وقُد دورة تحسين واحدة.',
  'Coordinate a small project with a real deadline and budget': 'نسّق مشروعاً صغيراً بموعد نهائي وميزانية حقيقية.',
  'Get certified and volunteer to run a team project': 'احصل على شهادة وتطوّع لإدارة مشروع فريق.',
  'Own a revenue number for a product line or territory': 'تحمّل مسؤولية رقم إيرادي لخط منتجات أو قطاع.',
  'Build and pitch a small partnership proposal': 'ابنِ عرض شراكة صغيراً وقدّمه.',
  'Sell one service or product to a paying customer': 'بيع خدمة واحدة أو منتج واحد لعميل دافع.',
  'Run a small freelance business for six months': 'أدر عملاً حراً صغيراً لمدة ستة أشهر.',
  // Operations & Supply Chain
  'Work in planning or procurement and own a supply metric': 'اعمل في التخطيط أو المشتريات وتحمل مسؤولية مؤشر توريد.',
  'Complete a planning certification and apply it to a live category': 'أكمل شهادة في التخطيط وطبّقها على فئة حيّة.',
  'Work in a planning team and own a forecast for a group of items': 'اعمل في فريق تخطيط وتحمل مسؤولية توقع لمجموعة أصناف.',
  'Complete a planning certification and apply the concepts to live data': 'أكمل شهادة في التخطيط وطبّق المفاهيم على بيانات حيّة.',
  'Support sourcing events and observe the whole process end to end': 'ادعم فعاليات التوريد ولاحظ العملية كاملة من طرفها إلى طرف.',
  'Own a small category of spend and its supplier relationships': 'تحمّل مسؤولية فئة إنفاق صغيرة وعلاقات مورديها.',
  'Work in a warehouse or distribution centre and learn the flow': 'اعمل في مستودع أو مركز توزيع وتعلّم مسار التدفق.',
  'Coordinate shipments for a small operation': 'نسّق الشحنات لعملية صغيرة.',
  // Finance & Accounting
  'Build a forecast for a real business, even a small one': 'ابنِ توقعاً لعمل حقيقي، مهما كان صغيراً.',
  'Complete a financial modelling course and reproduce a published model': 'أكمل دورة في النمذجة المالية وأعد إنتاج نموذج منشور.',
  'Work in a finance team doing reconciliations and month-end close': 'اعمل في فريق مالي يقوم بالمطابقات وإقفال نهاية الشهر.',
  'Complete an accounting qualification and apply it in a live ledger': 'أكمل شهادة محاسبة وطبّقها في دفتر حيّ.',
  'Complete a financial planning qualification and build a client plan for a real person': 'أكمل شهادة في التخطيط المالي وابنِ خطة عميل لشخص حقيقي.',
  'Work in a bank or wealth firm and support advisers': 'اعمل في مصرف أو شركة ثروة وادعم المستشارين.',
  'Build and defend a stock pitch as part of a university programme': 'ابنِ عرضاً على سهم ودافع عنه ضمن برنامج جامعي.',
  'Work in corporate finance or research as an analyst': 'اعمل في المالية المؤسسية أو البحث كمحلل.',
  'Work in a tax practice and support compliance and advisory': 'اعمل في مكتب ضرائب وادعم الامتثال والمشورة.',
  'Complete a tax qualification and assist on live engagements': 'أكمل شهادة ضريبية وأساعد في المهام الجارية.',
  'Work in treasury operations or financial control': 'اعمل في عمليات الخزينة أو الرقابة المالية.',
  'Own a daily cash reporting process and automate it': 'تحمّل مسؤولية عملية تقرير يومي عن النقد وأتمتها.',
  // Sales & Revenue
  'Sell something — even inbound or phone — and track your own numbers': 'بيع شيء ما — حتى عبر البريد أو الهاتف — وتتبّع أرقامك.',
  'Complete a sales certification and work a real pipeline': 'أكمل شهادة في المبيعات واعمل على خط صفقات حقيقي.',
  'Close a full sales cycle and own the numbers': 'أغلق دورة مبيعات كاملة وتحمل مسؤولية الأرقام.',
  'Move from inbound to larger, more complex deals': 'انتقل من الفرص الواردة إلى صفقات أكبر وأعقد.',
  'Own a sales report and make it trusted': 'تحمّل مسؤولية تقرير مبيعات واجعله جديراً بالثقة.',
  'Work in sales or as a revenue analyst and learn the systems': 'اعمل في المبيعات أو كمحلل إيرادات وتعلّم الأنظمة.',
  'Own onboarding for a set of customers and measure time to value': 'تحمّل مسؤولية إدماج مجموعة عملاء وقِس زمن الوصول إلى القيمة.',
  'Move from support into success with a real book': 'انتقل من الدعم إلى نجاح العملاء مع محفظة حقيقية.',
  // People & Human Resources
  'Recruit for a small business or a university society': 'قم بالتوظيف لعمل صغير أو لندية جامعية.',
  'Source and close one role end to end on a job board': 'استقطب وأغلق وظيفة واحدة من طرفها إلى طرف عبر لوحة وظائف.',
  'Own the full process for a family of roles': 'تحمّل مسؤولية العملية الكاملة لمجموعة وظائف مترابطة.',
  'Design and pilot a structured interview for one role': 'صمم وجرّب مقابلة منظّمة لوظيفة واحدة.',
  'Work in an HR or people team and own the casework and records': 'اعمل في فريق موارد بشرية وتحمل مسؤولية ملفات القضايا والسجلات.',
  'Get certified and support a live HR operation': 'احصل على شهادة وادعم عملية موارد بشرية حيّة.',
  'Support a business unit as an HR generalist and learn the business': 'ادعم وحدة أعمال كموارد بشرية شاملة وتعلّم مجال الأعمال.',
  'Coach managers and lead reviews for a team': 'وجّه المديرين وقدّم مراجعات لأداء الفريق.',
  'Design and deliver a workshop and measure whether it changed anything': 'صمم ونفّذ ورشة عمل وقِس ما إذا كان قد أحدثت أي فرق.',
  'Support an existing academy as a coordinator': 'ادعم أكاديمية قائمة بصفتك منسقاً.',
  'Support a salary review cycle and learn the data': 'ادعم دورة مراجعة الرواتب وتعلّم البيانات.',
  'Complete a compensation course and apply it to real job data': 'أكمل دورة في التعويضات وطبّقها على بيانات وظيفية حقيقية.',
  'Run an onboarding or payroll process with real ownership': 'أدر عملية إدماج أو كشوف أجور بمسؤولية حقيقية.',
  'Own a people report and make it accurate': 'تحمّل مسؤولية تقرير عن الموظفين واجعله دقيقاً.',
  'Build a people report that a leader actually uses': 'ابنِ تقريراً عن الموظفين يستخدمه أحد القادة فعلاً.',
  'Learn SQL against the HR systems and publish a finding': 'تعلّم SQL على أنظمة الموارد البشرية وانشر استنتاجاً.',
  // Healthcare & Life Sciences
  'Complete an accredited nursing programme and register': 'أكمل برنامج تمريض معتمداً وسجّل.',
  'Work in a clinical setting and build your portfolio': 'اعمل في بيئة سريرية وابنِ محفظتك المهنية.',
  'Complete an accredited medical assisting programme': 'أكمل برنامجاً معتمداً في المساعد الطبي.',
  'Volunteer or work in a clinic supporting clinical staff': 'تطوّع أو اعمل في عيادة لدعم الطاقم السريري.',
  'Work in a clinic or hospital administration team': 'اعمل في فريق إدارة عيادة أو مستشفى.',
  'Complete a health administration qualification': 'أكمل شهادة في إدارة الرعاية الصحية.',
  'Complete a pharmacy technician qualification and register': 'أكمل شهادة فني صيدلة وسجّل.',
  'Work in a community or hospital pharmacy': 'اعمل في صيدلية مجتمعية أو صيدلية مستشفى.',
  'Complete an MPH or equivalent and take a research assistant role': 'أكمل ماجستير الصحة العامة (MPH) أو ما يعادله وتحمّل دور مساعد بحث.',
  'Work in surveillance or health protection with a local team': 'اعمل في الرصد أو الحماية الصحية مع فريق محلي.',
  // Education & Training
  'Complete a teaching qualification and gain your registration': 'أكمل شهادة تدريسية واحصل على تسجيلك.',
  'Teach as a classroom assistant while completing training': 'درّس كمساعد صفّي أثناء إكمال التدريب.',
  'Complete a PGCE in your subject and register': 'أكمل PGCE في تخصصك وسجّل.',
  'Gain classroom experience as a teaching assistant': 'اكتسب خبرة صفّية كم مساعد تدريس.',
  'Complete a teaching qualification and specialise in SEN': 'أكمل شهادة تدريسية وتخصص في الاحتياجات التعليمية الخاصة.',
  'Support learners with additional needs in a classroom setting': 'ادعم المتعلمين ذوي الاحتياجات الإضافية داخل الصف.',
  'Design and pilot a short course and measure whether it worked': 'صمم وجرّب دورة قصيرة وقِس مدى نجاحها.',
  'Build subject knowledge alongside curriculum skills': 'ابنِ معرفتك بالمادة إلى جانب مهارات المناهج.',
  'Deliver a workshop for a real audience and gather feedback': 'نفّذ ورشة عمل لجمهور حقيقي واجمع التغذية الراجعة.',
  'Support a trainer and learn the craft': 'ادعم مدرباً وتعلّم الحرفة.',
  // Legal & Regulation
  'Work in a law firm, legal department or court support': 'اعمل في مكتب محاماة أو إدارة قانونية أو دعم المحاكم.',
  'Complete a paralegal qualification': 'أكمل شهادة موظف قانوني مساعد.',
  'Complete a paralegal qualification and join a legal team': 'أكمل شهادة موظف قانوني مساعد وانضم إلى فريق قانوني.',
  'Start as a legal assistant and specialise': 'ابدأ كمساعد قانوني وتخصص.',
  'Support contract drafting and administration in a legal or procurement team': 'ادعم صياغة العقود وإدارتها في فريق قانوني أو مشتريات.',
  'Complete a contract management qualification': 'أكمل شهادة في إدارة العقود.',
  'Support compliance testing in an assurance or audit team': 'ادعم اختبار الامتثال في فريق ضمان أو تدقيق.',
  'Complete a compliance or audit qualification': 'أكمل شهادة في الامتثال أو التدقيق.',
  // Business
  'Work in credit risk, assurance or a risk team': 'اعمل في مخاطر الائتمان أو الضمان أو فريق المخاطر.',
  'Complete an FRM or risk qualification and work in the function': 'أكمل شهادة FRM أو شهادة مخاطر واعمل في هذه الوظيفة.',
  // Finance & Accounting
  'Support a small business with its accounts': 'ادعم عملاً صغيراً في حساباته.',
  'Complete a bookkeeping qualification and work in practice': 'أكمل شهادة في المحاسبة العملية واعمل في المكتب.',
  'Join an audit firm or the finance team of a business': 'انضم إلى مكتب تدقيق أو الفريق المالي لشركة.',
  'Complete a professional accounting qualification': 'أكمل شهادة محاسبة مهنية.',
  // Engineering & Manufacturing
  'Complete an accredited mechanical engineering degree': 'أكمل شهادة جامعية معتمدة في الهندسة الميكانيكية.',
  'Build or design something physical and document the process': 'ابنِ أو صمم شيئاً مادياً ووثّق العملية.',
  'Complete an accredited civil engineering degree': 'أكمل شهادة جامعية معتمدة في الهندسة المدنية.',
  'Work on site or in a design office and learn both sides': 'اعمل في الموقع أو مكتب التصميم وتعلّم الجانبين.',
  'Complete an accredited electrical engineering degree': 'أكمل شهادة جامعية معتمدة في الهندسة الكهربائية.',
  'Work in maintenance or design on electrical systems': 'اعمل في الصيانة أو التصميم على الأنظمة الكهربائية.',
  'Work on a production line and lead a small improvement': 'اعمل على خط إنتاج وقُد تحسيناً صغيراً.',
  'Complete a Lean Six Sigma Green Belt and apply it to a live process': 'أكمل شارة الحزام الأخضر في Lean Six Sigma وطبّقها على عملية حيّة.',
  'Work in quality inspection or test and learn the standards': 'اعمل في فحص الجودة أو الاختبار وتعلّم المعايير.',
  'Complete a Green Belt and lead a small improvement': 'أكمل الحزام الأخضر وقد تحسيناً صغيراً.',
  'Complete an accredited architecture programme and complete the professional qualification': 'أكمل برنامجاً معتمداً في العمارة وأنجز الشهادة المهنية.',
  'Work in a practice and build a portfolio of built work': 'اعمل في مكتب عمارة وابنِ محفظة من الأعمال المنفَّذة.',

  // --- Intermediate path steps ---
  // Technology & Software
  'Own a product area end to end and mentor junior engineers': 'تحمّل مسؤولية منطقة منتج من طرفها إلى طرف وأدرج المهندسين الجدد.',
  'Lead accessibility and performance standards for a codebase': 'قدّ معايير إتاحة الوصول والأداء لقاعدة شيفرة.',
  'Own a complete user journey across frontend and backend': 'تحمّل مسؤولية رحلة مستخدم كاملة عبر الواجهة الأمامية والخلفية.',
  'Introduce testing and monitoring into an existing service': 'أدخل الاختبار والرصد في خدمة قائمة.',
  'Own a feature area and write the tests that guard it': 'تحمّل مسؤولية منطقة ميزة واكتب الاختبارات التي تحميها.',
  'Improve the developer workflow for the whole team': 'حسّن سير عمل المطورين للفريق كله.',
  'Own a mobile surface across both platforms': 'تحمّل مسؤولية واجهة جوال عبر المنصتين.',
  'Reduce crash and startup metrics for the whole app': 'خفض مؤشرات الأعطال وزمن بدء التشغيل للتطبيق كله.',
  'Own automated regression for a whole product area': 'تحمّل مسؤولية الاختبارات الانحدارية الآلية لمنطقة منتج كاملة.',
  'Introduce quality gates into the release pipeline': 'أدخل بوابات الجودة في خط النشر.',
  'Own reliability for a service with real customer traffic': 'تحمّل مسؤولية موثوقية خدمة تستقبل حركة عملاء حقيقية.',
  'Lead incident response for a critical service': 'قد الاستجابة للحوادث في خدمة حرجة.',
  'Own a model in production including its evaluation pipeline': 'تحمّل مسؤولية نموذج في الإنتاج بما فيه خط التقييم.',
  'Improve inference cost and latency for a live system': 'حسّن تكلفة الاستدلال وزمن الاستجابة في نظام حيّ.',
  'Own infrastructure for a service with production traffic': 'تحمّل مسؤولية البنية التحتية لخدمة ذات حركة إنتاج.',
  'Build a self-service deployment path for developers': 'ابنِ مسار نشر ذاتي الخدمة للمطورين.',
  // Security & Compliance
  'Own detection rules for a log source': 'تحمّل مسؤولية قواعد الكشف لمصدر سجلات.',
  'Run incident response for a real or simulated breach': 'أدر الاستجابة للحوادث لاختراق حقيقي أو محاكى.',
  // Data & Analytics
  'Own a metric definition and the reporting around it': 'تحمّل مسؤولية تعريف مؤشر والتقارير المحيطة به.',
  'Build a self-serve dashboard that a business team uses': 'ابنِ لوحة متابعة ذاتية الخدمة يستخدمها فريق تجاري.',
  'Own an analytical question that influences a business decision': 'تحمّل مسؤولية سؤال تحليلي يؤثر في قرار تجاري.',
  'Build the data pipeline your models depend on': 'ابنِ خط البيانات الذي تعتمد عليه نماذجك.',
  'Own the modelled layer for a business domain': 'تحمّل مسؤولية الطبقة النموذجية لمجال تجاري.',
  'Introduce testing and documentation standards': 'أدخل معايير الاختبار والتوثيق.',
  'Own the reporting for a business area': 'تحمّل مسؤولية التقارير لمنطقة تجارية.',
  'Build the semantic model that the dashboards sit on': 'ابنِ النموذج الدلالي الذي تستند عليه لوحات المتابعة.',
  // Security & Compliance
  'Own security for a product area including threat modelling': 'تحمّل مسؤولية الأمن في منطقة منتج بما في ذلك نمذجة التهديدات.',
  'Embed secure defaults into the build pipeline': 'ادمج الإعدادات الآمنة الافتراضية في خط البناء.',
  'Own assurance engagements end to end': 'تحمّل مسؤولية مهام الضمان من طرفها إلى طرف.',
  'Build reusable assessment tooling and checklists': 'ابنِ أدوات تقييم وقوائم تحقق قابلة لإعادة الاستخدام.',
  // Design & Creative
  'Own the end-to-end design of a product area': 'تحمّل مسؤولية التصميم من طرفه إلى طرف لمنطقة منتج.',
  'Establish and govern a design system': 'أسّس نظام تصميم وأدِره.',
  'Own a product area from discovery to release': 'تحمّل مسؤولية منطقة منتج من الاكتشاف حتى الإصدار.',
  'Build and maintain the design system for your area': 'ابنِ نظام التصميم لمنطقتك وصِنه.',
  'Own visual identity for a client or product line': 'تحمّل مسؤولية الهوية البصرية لعميل أو خط منتجات.',
  'Build templates that speed up production without flattening the work': 'ابنِ قوالب تسرّع الإنتاج دون تسطيح الطابع الفني.',
  'Own identity projects from brief to rollout': 'تحمّل مسؤولية مشاريع الهوية من الموجز حتى التطبيق.',
  'Write and defend brand strategy with clients': 'اكتب استراتيجية العلامة التجارية ودافع عنها مع العملاء.',
  'Own animation for a product or campaign': 'تحمّل مسؤولية الرسوم المتحركة لمنتج أو حملة.',
  'Build motion components that other designers reuse': 'ابنِ مكوّنات حركية يعيد استخدامها مصمّمون آخرون.',
  // Product & Leadership
  'Own a product area and its roadmap end to end': 'تحمّل مسؤولية منطقة منتج وخارطة طريقها من طرفها إلى طرف.',
  'Establish the metric set your team is judged on': 'أسّس مجموعة المؤشرات التي يُقيَّم فريقك عليها.',
  'Run delivery for a full product area across squads': 'أدر التسليم لمنطقة منتج كاملة عبر فرق العمل.',
  'Coach new product owners on backlog quality': 'وجّه مالكي المنتجات الجدد في جودة قائمة الأعمال.',
  'Own a complex programme spanning several teams': 'تحمّل مسؤولية برنامج معقد يمتد عبر عدة فرق.',
  'Establish the reporting and governance rhythm': 'أسّس إيقاع التقارير والحوكمة.',
  // Marketing & Growth
  'Own a channel or campaign portfolio with a real budget': 'تحمّل مسؤولية محفظة قناة أو حملة بميزانية حقيقية.',
  'Build the reporting that ties activity to commercial outcomes': 'ابنِ التقارير التي تربط النشاط بالنتائج التجارية.',
  'Own a channel and its full budget and reporting': 'تحمّل مسؤولية قناة وميزانيتها الكاملة وتقاريرها.',
  'Build lifecycle automations that run without daily oversight': 'ابنِ أتمتة دورة العميل تعمل دون إشراف يومي.',
  'Own organic performance for a set of key pages or topics': 'تحمّل مسؤولية الأداء العضوي لمجموعة صفحات أو مواضيع رئيسية.',
  'Set the measurement and reporting for organic channels': 'حدد القياس والتقارير للقنوات العضوية.',
  'Own a content channel with a target audience and metrics': 'تحمّل مسؤولية قناة محتوى بجمهور مستهدف ومؤشرات.',
  'Build the editorial calendar and the briefs behind it': 'ابنِ التقويم التحريري والموجزات التي تقف خلفه.',
  'Own a brand channel and its community': 'تحمّل مسؤولية قناة علامة تجارية ومجتمعها.',
  'Build the reporting and the content engine behind it': 'ابنِ التقارير ومحرك المحتوى الذي يقف خلفها.',
  'Own a brand and its campaign calendar': 'تحمّل مسؤولية علامة تجارية وتقويم حملاتها.',
  'Govern identity application across channels': 'أدر تطبيق الهوية عبر القنوات.',
  // Product & Leadership
  'Own product marketing for a portfolio': 'تحمّل مسؤولية تسويق المنتج لمحفظة.',
  'Run launches end to end including the field work': 'أدر الإطلاقات من طرفها إلى طرف بما في ذلك العمل الميداني.',
  // Business
  'Own requirements for a workstream end to end': 'تحمّل مسؤولية متطلبات مسار عمل من طرفه إلى طرف.',
  'Introduce or improve the analysis practice on your team': 'أدخل أو حسّن ممارسة التحليل في فريقك.',
  'Own a workstream and present its findings': 'تحمّل مسؤولية مسار عمل وقدّم نتائجه.',
  'Lead a small team on an engagement': 'قد فريقاً صغيراً في مهمة.',
  'Own an operational area and its budget and team': 'تحمّل مسؤولية منطقة تشغيلية وميزانيتها وفريقها.',
  'Run a continuous improvement programme': 'أدر برنامج تحسين مستمر.',
  'Own a project end to end including risk and reporting': 'تحمّل مسؤولية مشروع من طرفه إلى طرف بما في ذلك المخاطر والتقارير.',
  'Standardise the delivery practices on your team': 'وحّد ممارسات التسليم في فريقك.',
  'Own a commercial pipeline with real revenue attached': 'تحمّل مسؤولية خط مبيعات مرتبط بإيرادات حقيقية.',
  'Negotiate and manage commercial agreements independently': 'تفاوض على الاتفاقيات التجارية وأدرها بشكل مستقل.',
  'Grow past founder-only delivery with a small team': 'توسّع إلى ما يتجاوز التنفيذ الفردي مع فريق صغير.',
  'Build repeatable processes you can hand over': 'ابنِ عمليات قابلة للتكرار يمكنك تسليمها.',
  // Operations & Supply Chain
  'Own a category or a planning cycle end to end': 'تحمّل مسؤولية فئة أو دورة تخطيط من طرفها إلى طرف.',
  'Lead supplier reviews and improvement plans': 'قد مراجعات الموردين وخطط التحسين.',
  'Own a category planning cycle': 'تحمّل مسؤولية دورة تخطيط فئة.',
  'Improve parameters and explain the results': 'حسّن المعايير واشرح النتائج.',
  'Run sourcing events and own a category': 'أدر فعاليات التوريد وتحمل مسؤولية فئة.',
  'Own contract compliance and supplier performance': 'تحمّل مسؤولية امتثال العقود وأداء الموردين.',
  'Own carrier relationships and delivery performance': 'تحمّل مسؤولية علاقات ناقلي الشحن وأداء التسليم.',
  'Improve a logistics process and measure it': 'حسّن عملية لوجستية وقِس أثرها.',
  // Finance & Accounting
  'Own the forecast for a business area': 'تحمّل مسؤولية التوقع لمنطقة تجارية.',
  'Become the trusted source of the numbers for a leadership team': 'كن المصدر الموثوق للأرقام أمام فريق القيادة.',
  'Own a set of ledgers and the month-end close': 'تحمّل مسؤولية مجموعة دفاتر وإقفال نهاية الشهر.',
  'Prepare management accounts independently': 'أعد الحسابات الإدارية بشكل مستقل.',
  'Own a book of client plans and the reviews': 'تحمّل مسؤولية محفظة خطط عملاء والمراجعات.',
  'Build a niche around a client segment': 'ابنِ تخصصاً مميزاً حول شريحة من العملاء.',
  'Own coverage of a sector and publish research': 'تحمّل مسؤولية تغطية قطاع وانشر الأبحاث.',
  'Build models used by portfolio managers': 'ابنِ نماذج يستخدمها مديرو المحافظ الاستثمارية.',
  'Own client compliance and advise on positions': 'تحمّل مسؤولية امتثال العملاء وتقديم المشورة في المواقف.',
  'Build planning relationships with business clients': 'ابنِ علاقات تخطيط مع العملاء التجاريين.',
  'Own forecasting and bank relationships': 'تحمّل مسؤولية التوقعات وعلاقات البنوك.',
  'Implement treasury management tooling': 'نفّذ أدوات إدارة الخزينة.',
  // Sales & Revenue
  'Own a territory and hit quota consistently': 'تحمّل مسؤولية قطاع جغرافي وحقق الحصة بانتظام.',
  'Coach newer reps on discovery and pipeline discipline': 'وجّه مندوبي المبيعات الجدد في الاكتشاف وانضباط خط المبيعات.',
  'Own a territory of mid-market accounts': 'تحمّل مسؤولية محفظة حسابات في السوق المتوسط.',
  'Build repeatable account plans and expansion motions': 'ابنِ خطط حسابات قابلة للتكرار ومسارات توسع.',
  'Own the CRM structure and the core reporting': 'تحمّل مسؤولية بنية أنظمة CRM والتقارير الأساسية.',
  'Build the forecasting process the team relies on': 'ابنِ عملية التوقع التي يعتمد عليها الفريق.',
  'Own a book of enterprise accounts': 'تحمّل مسؤولية محفظة حسابات الشركات الكبرى.',
  'Build the onboarding and review playbooks': 'ابنِ أدلة الإدماج ومراجعات الحسابات.',
  // People & Human Resources
  'Own a hiring pipeline and its metrics': 'تحمّل مسؤولية مسار توظيف ومؤشراته.',
  'Build a sourcing strategy for a hard discipline': 'ابنِ استراتيجية استقطاب لتخصص يصعب найاده.',
  'Own hiring for a business unit and its metrics': 'تحمّل مسؤولية التوظيف لوحدة أعمال ومؤشراته.',
  'Standardise scorecards across interviewers': 'وحّد بطاقات التقييم بين المحاورين.',
  'Own employee relations for a business unit': 'تحمّل مسؤولية علاقات الموظفين لوحدة أعمال.',
  'Own the employee lifecycle processes end to end': 'تحمّل مسؤولية عمليات دورة حياة الموظف من طرفها إلى طرف.',
  'Partner with a full business unit and its leadership': 'اشترك مع وحدة أعمال كاملة وقيادتها.',
  'Own workforce planning for a function': 'تحمّل مسؤولية تخطيط القوى العاملة لوظيفة.',
  'Own a learning programme for a population': 'تحمّل مسؤولية برنامج تعلم لفئة من الموظفين.',
  'Build the curriculum and the measurement around it': 'ابنِ المنهج والقياس المحيط به.',
  'Own benchmarking and the salary review cycle': 'تحمّل مسؤولية المقارنات ودورة مراجعة الرواتب.',
  'Model benefit and reward change options': 'انمذج خيارات تغيير المزايا والحزم.',
  'Own core people processes end to end': 'تحمّل مسؤولية عمليات الموارد البشرية الأساسية من طرفها إلى طرف.',
  'Automate and document the operational backbone': 'أتمت ووثّق البنية التشغيلية الأساسية.',
  'Own the core people reporting for the business': 'تحمّل مسؤولية التقارير الأساسية للموظفين في الشركة.',
  'Run attrition and workforce analysis that drives action': 'أجرِ تحليل المغادرة والقوى العاملة الذي يقود إلى الفعل.',
  // Healthcare & Life Sciences
  'Take charge of a shift or a case load': 'تحمّل مسؤولية نوبة أو عبء حالات.',
  'Lead a quality improvement project on your unit': 'قد مشروع تحسين جودة في وحدتك.',
  'Own patient preparation and records for a clinic day': 'تحمّل مسؤولية تحضير المرضى وسجلات يوم العيادة.',
  'Support minor procedures with confidence': 'ادعم الإجراءات البسيطة بثقة.',
  'Own the administrative operation of a service': 'تحمّل مسؤولية التشغيل الإداري لخدمة.',
  'Lead accreditation and quality work': 'قد أعمال الاعتماد والجودة.',
  'Own dispensary workflow and stock accuracy': 'تحمّل مسؤولية سير عمل الصرف ودقة المخزون.',
  'Support specialised services such as vaccination clinics': 'ادعم الخدمات المتخصصة مثل عيادات التطعيم.',
  'Own a surveillance area and its reporting': 'تحمّل مسؤولية نطاق رصد وتقاريره.',
  'Lead outbreak investigations and programme evaluations': 'قد تحقيقات تفشي الأوبئة وتقييمات البرامج.',
  // Education & Training
  'Own a subject or key stage with cross-curricular coordination': 'تحمّل مسؤولية مادة أو مرحلة رئيسية مع تنسيق عبر المناهج.',
  'Mentor new teachers and lead a department': 'وجّه المعلمين الجدد وقدّ إدارة قسم.',
  'Lead your subject department and its resources': 'قد قسم تخصصك وموارده.',
  'Mentor new teachers and track cohort outcomes': 'وجّه المعلمين الجدد وتتبّع نتائج الدفعات.',
  'Hold a SENCO portfolio and coordinate provision': 'تحمّل مسؤولية محفظة منسق الدعم وتنسّق برامج الدعم.',
  'Train colleagues on inclusive practice': 'درّب الزملاء على الممارسات الشاملة.',
  'Own a curriculum area and its accreditation': 'تحمّل مسؤولية مجال مناهج واعتماده.',
  'Review and improve other designers’ work': 'راجع عمل المصمّمين الآخرين وحسّنه.',
  'Own a training programme and its participant outcomes': 'تحمّل مسؤولية برنامج تدريب ونتائج المشاركين فيه.',
  'Design and deliver new programmes from scratch': 'صمم ونفّذ برامج جديدة من الصفر.',
  // Legal & Regulation
  'Own document and matter administration independently': 'تحمّل مسؤولية إدارة الوثائق والملفات بشكل مستقل.',
  'Support a lawyer with research and case preparation': 'ادعم محامياً في البحث وإعداد القضايا.',
  'Own matters independently under supervision': 'تحمّل مسؤولية الملفات بشكل مستقل تحت إشراف.',
  'Lead specific case work such as discovery or due diligence': 'قد أعمال قضايا محددة مثل الاكتشاف أو العناية الواجبة.',
  'Own contract types end to end including negotiation': 'تحمّل مسؤولية أنواع العقود من طرفها إلى طرف بما في ذلك التفاوض.',
  'Improve templates and shorten turnaround times': 'حسّن القوالب وقلّص زمن الإنجاز.',
  'Own a regulatory area and its control testing': 'تحمّل مسؤولية نطاق تنظيمي واختبار ضوابطه.',
  'Build and run remediation plans': 'ابنِ ونفّذ خطط المعالجة.',
  // Business
  'Own a risk domain and its register': 'تحمّل مسؤولية مجال مخاطر وسجله.',
  'Run scenario testing and reporting': 'أجرِ اختبار السيناريوهات والتقارير.',
  // Finance & Accounting
  'Own a full set of books and the month-end routine': 'تحمّل مسؤولية مجموعة دفاتر كاملة وإجراءات نهاية الشهر.',
  'Support the year-end accounts and tax filings': 'ادعم حسابات نهاية السنة والإقرارات الضريبية.',
  'Own testing on an audit area and its working papers': 'تحمّل مسؤولية اختبار نطاق تدقيق وأوراق عمله.',
  'Plan and review junior work': 'خطّط وراجع أعمال المبتدئين.',
  // Engineering & Manufacturing
  'Own a product or subsystem through to production': 'تحمّل مسؤولية منتج أو نظام فرعي حتى الإنتاج.',
  'Lead a design review and verification programme': 'قد مراجعة تصميم وبرنامج تحقق.',
  'Own a structure or package through detailed design': 'تحمّل مسؤولية منشأة أو حزمة عبر التصميم التفصيلي.',
  'Lead technical coordination on site': 'قد التنسيق الفني في الموقع.',
  'Own a system design through commissioning': 'تحمّل مسؤولية تصميم نظام حتى التشغيل التجريبي.',
  'Lead a fault investigation and root cause fix': 'قد تحقيق عطل وإصلاح السبب الجذري.',
  'Own a production process and its capability': 'تحمّل مسؤولية عملية إنتاج وقدرتها.',
  'Lead cross-functional improvement projects': 'قد مشاريع تحسين عبر الفرق.',
  'Own a product or process quality plan': 'تحمّل مسؤولية خطة جودة لمنتج أو عملية.',
  'Lead internal audits and CAPA investigations': 'قد التدقيقات الداخلية وتحقيقات CAPA.',
  'Lead a project through detailed design and planning': 'قد مشروعاً عبر التصميم التفصيلي والتخطيط.',
  'Own technical detailing and quality of output': 'تحمّل مسؤولية التفاصيل الفنية وجودة المخرجات.',

  // --- Advanced path steps ---
  // Technology & Software
  'Define the frontend platform strategy across multiple teams': 'حدد استراتيجية واجهة المستخدم الأمامية عبر عدة فرق.',
  'Grow engineers through coaching and technical review leadership': 'نمّي المهندسين من خلال التوجيه وقيادة المراجعة التقنية.',
  'Design the multi-service architecture for a new product line': 'صمم هندسة الخدمات المتعددة لخط منتج جديد.',
  'Lead incident reviews and reliability standards across teams': 'قيادة مراجعات الحوادث ومعايير الموثوقية عبر الفرق.',
  'Lead technical design across multiple squads': 'قيادة التصميم التقني عبر عدة فرقات عمل.',
  'Build the engineering career ladder and hiring standards': 'ابنِ سلم مسير المهندسين ومعايير التوظيف.',
  'Define the shared mobile platform and release process': 'حدد منصة جوال مشتركة وعملية الإطلاق.',
  'Lead mobile architecture across multiple product teams': 'قيادة هندسة الجوال عبر عدة فرق منتج.',
  'Define the organisation-wide quality strategy': 'حدد استراتيجية الجودة على مستوى المؤسسة.',
  'Build and lead a quality engineering team': 'ابنِ وقُد فريق هندسة الجودة.',
  'Define reliability standards across the company': 'حدد معايير الموثوقية على مستوى الشركة.',
  'Build and lead the reliability engineering function': 'ابنِ وقُد وظيفة هندسة الموثوقية.',
  'Define the model and platform strategy for the organisation': 'حدد استراتيجية النموذج والمنصة للمؤسسة.',
  'Build the applied research team and its evaluation standards': 'ابنِ فريق بحث تطبيقي ومعايير التقييم الخاصة به.',
  'Define the cloud platform strategy across teams': 'حدد استراتيجية منصة السحابة عبر الفرق.',
  'Lead multi-region reliability and cost governance': 'قيادة الموثوقية عبر مناطق متعددة وإدارة التكلفة.',
  // Security & Compliance
  'Design the security monitoring and detection strategy': 'صمم استراتيجية الرصد والكشف الأمني.',
  'Lead compliance audits and security architecture': 'قيادة عمليات التدقيق الامتثالي وهندسة الأمن.',
  // Data & Analytics
  'Define the analytics roadmap and data strategy': 'حدد خارطة طريق التحليلات واستراتيجية البيانات.',
  'Lead a team of analysts and grow their capability': 'قيادة فريق محللين ونمِّي قدراتهم.',
  'Define the data science roadmap and review standards': 'حدد خارطة طريق علوم البيانات ومعايير المراجعة.',
  'Lead a team of scientists and set research direction': 'قيادة فريق علماء وحدد اتجاه البحث.',
  'Define the company-wide data architecture and metric governance': 'حدد شركة واسعة النطاق لبنية البيانات وإدارة المقاييس.',
  'Lead the analytics engineering function and hiring': 'قيادة وظيفة هندسة التحليلات والتوظيف.',
  'Define the reporting and insight strategy across the company': 'حدد استراتيجية الإبلاغ والرؤى عبر الشركة.',
  'Lead the BI team and the data governance model': 'قيادة فريق ذكاء الأعمال ونموذج إدارة البيانات.',
  // Security & Compliance
  'Define the application security strategy across engineering': 'حدد استراتيجية أمن التطبيقات عبر الهندسة.',
  'Lead the security engineering team and its standards': 'قيادة فريق هندسة الأمن ومعاييره.',
  'Lead a practice area and the methodology behind it': 'قيادة منطقة ممارسة والمنهجية التي تقوم عليها.',
  'Own multiple client engagements and their business relationships': 'تحمل مسؤولية علاقات مشروعات متعددة مع العملاء.',
  // Design & Creative
  'Define the design vision and standards across products': 'حدد رؤية التصميم ومعاييره عبر المنتجات.',
  'Build and lead the design team and its craft bar': 'ابنِ وقُد فريق التصميم ومستوى مهارته.',
  'Set the design language across the product portfolio': 'ضع لغة التصميم عبر محفظة المنتجات.',
  'Lead the design team and raise the craft bar': 'قيادة فريق التصميم ورفع مستواه المهني.',
  'Set art direction across campaigns and channels': 'ضع التوجيه الفني عبر الحملات والقنوات.',
  'Lead a creative team and its client relationships': 'قيادة فريق إبداعي وعلاقاته بالعملاء.',
  'Set creative direction for a brand portfolio': 'ضع التوجيه الإبداعي لمحفظة علامات تجارية.',
  'Lead and mentor a brand studio team': 'قيادة فريق استوديو علامات تجارية وإرشاده.',
  'Define the motion language for a brand': 'حدد لغة الحركة المفضلة للعلامة.',
  'Lead a motion team and production pipeline': 'قيادة فريق رسوم متحركة وخط إنتاج.',
  // Product & Leadership
  'Define the product portfolio strategy': 'حدد استراتيجية محفظة المنتجات.',
  'Grow a product management team and its operating cadence': 'نمّي فريق إدارة المنتج وإيقاع تشغيله.',
  'Own the product operating model across teams': 'تحمل نموذج تشغيل المنتج عبر الفرق.',
  'Lead a product management group': 'قيادة مجموعة إدارة المنتج.',
  'Direct a portfolio of programmes and the operating model': 'وجه محفظة من البرامج ونموذج التشغيل.',
  'Build the programme management capability in the organisation': 'ابنِ قدرة إدارة البرامج في المؤسسة.',
  // Marketing & Growth
  'Own the full marketing plan and team': 'تحمل الخطة التسويقية الكاملة والفريق.',
  'Set brand and demand strategy across markets': 'ضع استراتيجية العلامة والطلب عبر الأسواق.',
  'Own the acquisition plan across channels': 'تحمل خطة الاكتساب عبر القنوات.',
  'Set the measurement and experimentation standards': 'ضع معايير القياس والتجربة.',
  'Own the organic growth strategy across markets': 'تحمل استراتيجية النمو العضوي عبر الأسواق.',
  'Build an in-house content and SEO capability': 'ابنِ قدرة محتوى وتحسين محركات البحث داخل المنزل.',
  'Own the content strategy and the team producing it': 'تحمل استراتيجية المحتوى والفريق الذي ينتجه.',
  'Set editorial standards across a brand portfolio': 'ضع معايير التحرير عبر محفظة علامات.',
  'Own social strategy across channels and markets': 'تحمل استراتيجية التواصل الاجتماعي عبر القنوات والأسواق.',
  'Build and lead the social team': 'ابن وقود فريق التواصل الاجتماعي.',
  'Own brand portfolio strategy': 'تحمل استراتيجية محفظة العلامات.',
  'Sit on the executive team shaping company strategy': 'اجلس في الفريق التنفيذي وصاغ استراتيجية الشركة.',
  // Product & Leadership
  'Own the go-to-market strategy across the portfolio': 'تحمل استراتيجية الوصول إلى السوق عبر المحفظة.',
  'Lead the product marketing team and its practice': 'قيادة فريق تسويق المنتج وممارسته.',
  // Business
  'Lead a portfolio of business change initiatives': 'قيادة محفظة من مبادرات التغيير التجاري.',
  'Set the analysis standards across the organisation': 'ضع معايير التحليل عبر المؤسسة.',
  'Own an engagement and the client relationship': 'تحمل مسؤولية مهمة والعلاقة مع العميل.',
  'Develop the practice and win new work': 'طوّر الممارسة وفز بعمل جديد.',
  'Own operations for a region or business unit': 'تحمل تشغيل منطقة أو وحدة تجارية.',
  'Set the operating model and standards across sites': 'ضع نموذج التشغيل والمعايير عبر المواقع.',
  'Lead a portfolio of projects and the methodology': 'قيادة محفظة من المشاريع والمنهجية.',
  'Coach and develop project managers across the business': 'درّبط المطورين لل إدارة المشاريع عبر المؤسسة.',
  'Own commercial strategy and the partnerships that deliver it': 'تحمل الاستراتيجية التجارية والشراكات التي تنفذها.',
  'Build the business development function': 'ابنِ وظيفة التطوير التجاري.',
  'Own multiple revenue streams or an investment portfolio': 'تحمل دفقات إيرادية متعددة أو محفظة استثمارية.',
  'Mentor other founders and invest in the ecosystem': 'وجه أصحاب المشاريع الآخرين واستثمر في النظام البيئي.',
  // Operations & Supply Chain
  'Own network design and supply risk': 'تحمل تصميم الشبكة ومخاطر التوريد.',
  'Lead the supply chain function and its strategy': 'قيادة وظيفة سلسلة التوريد واستراتيجيتها.',
  'Lead the integrated planning process across functions': 'قيادة عملية التخطيط المتكاملة عبر الوظائف.',
  'Design the planning model and systems': 'صمم نموذج التخطيط والأنظمة.',
  'Own category strategy and the total cost picture': 'تحمل استراتيجية فئة والتكلفة الإجمالية.',
  'Lead the procurement function and its policy': 'قيادة وظيفة المشتريات وسياستها.',
  'Own distribution network decisions': 'تحمل قرارات شبكة التوزيع.',
  'Lead the logistics team and its standards': 'قيادة فريق الخدمات اللوجستية ومعاييره.',
  // Finance & Accounting
  'Own the group planning model': 'تحمل نموذج التخطيط الجماعي.',
  'Shape planning practice and the finance team’s operating rhythm': 'شكل ممارسة التخطيط وإيقاع عمل فريق المالية.',
  'Own statutory reporting and the finance calendar': 'تحمل الإعداد القانوني والتقويم المالي.',
  'Lead the finance function and its controls': 'قيادة وظيفة المالية وضوابطها.',
  'Lead a team of planners and the practice': 'قيادة فريق من المخططين وممارستهم.',
  'Set advice strategy and the firm’s growth plan': 'ضع استراتيجية الاستشارات ونمو الشركة.',
  'Manage a portfolio and its risk': 'مدير محفظتها ومخاطرها.',
  'Lead the research process and the team’s standard of proof': 'قيادة عملية البحث ومعيار الأدلة للفريق.',
  'Lead complex advisory engagements': 'قيادة مهام استشارية معقدة.',
  'Own the technical standards of the practice': 'تحمل المعايير التقنية للممارسة.',
  'Own funding strategy and financial risk policy': 'تحمل استراتيجية التمويل وسياسة المخاطر المالية.',
  'Lead the treasury function and its controls': 'قيادة وظيفة الخزينة وضوابطها.',
  // Sales & Revenue
  'Own a strategic territory or named account group': 'تحمل قطاع استراتيجي أو مجموعة حسابات مسماة.',
  'Lead the sales team and the forecast process': 'قيادة فريق المبيعات وعملية التوقع.',
  'Own strategic enterprise accounts and the executive relationships': 'تحمل حسابات الشركات الكبرى والعلاقات التنفيذية.',
  'Lead a team and the enterprise sales motion': 'قيادة فريق وحركة مبيعات الشركات الكبرى.',
  'Own the revenue operating system across teams': 'تحمل نظام التشغيل للإيرادات عبر الفرق.',
  'Lead the revenue operations function and its tooling': 'قيادة وظيفة العمليات التجارية وتدقيقها.',
  'Own the success organisation and its strategy': 'تحمل منظمة النجاح واستراتيجيتها.',
  'Design the customer lifecycle beyond the contract': 'صمم دورة حياة العميل بعد العقد.',
  // People & Human Resources
  'Own talent acquisition strategy and the hiring manager relationship': 'تحمل استراتيجية اكتساب المواهب والعلاقة مع مديري التوظيف.',
  'Lead a recruiting team across functions': 'قيادة فريق توظيف عبر الوظائف.',
  'Own the hiring strategy and the manager partnership': 'تحمل استراتيجية التوظيف والشراكة مع المدراء.',
  'Build the talent acquisition function and its standards': 'ابن وظيفة اكتساب المواهب ومعاييرها.',
  'Own policy and the legal exposure behind it': 'تحمل المسؤولية السياسية والتعرض القانوني وراءه.',
  'Lead the HR function and its standards': 'قيادة وظيفة الموارد البشرية ومعاييرها.',
  'Partner with executives on organisation-wide decisions': 'شارك التنفيذيين في قرارات على مستوى المؤسسة.',
  'Lead the HR business partnering model': 'قيادة نموذج شراكة الموارد البشرية.',
  'Own the learning strategy across the organisation': 'تحمل استراتيجية التعلم على مستوى المؤسسة.',
  'Build the capability and coach the team that delivers it': 'ابن القدرة ووجه الفريق الذي يقدمها.',
  'Own total rewards strategy and the budget': 'تحمل استراتيجية المكافآت الإجمالية والميزانية.',
  'Advise executives on pay positioning': 'أوجّه التنفيذيين حول التموضع في الأجور.',
  'Own the people systems strategy and data model': 'تحمل استراتيجية أنظمة الموارد البشرية ونموذج البيانات.',
  'Lead the people operations function and its controls': 'قيادة وظيفة العمليات البشرية وضوابطها.',
  'Own the people data model and governance': 'تحمل نموذج بيانات الموارد البشرية وحوكمته.',
  'Set the people insight strategy across the organisation': 'ضع استراتيجية الرؤى البشرية عبر المؤسسة.',
  // Healthcare & Life Sciences
  'Advance into advanced practice or nurse management': 'تطوير المسيرة نحو الممارسة المتقدمة أو إدارة التمريض',
  'Lead service design for a pathway of care': 'قيادة تصميم الخدمة لمسار الرعاية',
  'Become a lead MA or move into clinical or administrative leadership': 'التحول إلى مساعد طبي رئيسي أو التوسع في القيادة السريرية أو الإدارية',
  'Own practice operations and standards': 'إدارة عمليات الممارسة ومعاييرها',
  'Manage a whole service and its performance': 'إدارة خدمة كاملة وأدائها',
  'Own operational strategy across sites': 'وضع استراتيجية تشغيلية عبر المواقع',
  'Supervise technicians and own dispensary performance': 'إشراف الفنيين وتحمل مسؤولية أداء الصيدلية',
  'Move into pharmacy management or the pharmacist pathway': 'التحول إلى إدارة الصيدلية أو مسار الصيدلي',
  'Set public health strategy and commission evidence': 'وضع استراتيجية الصحة العامة وتكليف الأدلة',
  'Lead a public health team and its partnerships': 'قيادة فريق صحة عامة وشراكاته',
  // Education & Training
  'Hold whole-school responsibility for a priority area': 'تحمل مسؤولية كاملة عن منطقة أولوية في المدرسة',
  'Lead teaching and learning across the school': 'قيادة التعليم والتعلم عبر المدرسة',
  'Lead whole-school curriculum or pastoral strategy': 'قيادة استراتيجية المناهج أو الرعاية الرعوية على مستوى المدرسة',
  'Move into senior leadership or inspection': 'التحول إلى قيادة عليا أو تفتيش',
  'Lead inclusion strategy across the school': 'قيادة استراتيجية الإدماج عبر المدرسة',
  'Advise on accessibility and SEND compliance': 'تقديم المشورة بشأن إتاحة الوصول والامتثال للاحتياجات التعليمية الخاصة',
  'Set curriculum strategy across a portfolio': 'وضع استراتيجية المناهج عبر محفظة',
  'Lead qualification and accreditation teams': 'قيادة فرق التأهيل والاعتماد',
  'Lead the training strategy and the team delivering it': 'قيادة استراتيجية التدريب والفريق الذي ينفذه',
  'Coach leaders to develop their own people': 'توجيه القادة لتطوير أنفسهم',
  // Legal & Regulation
  'Run a busy lawyer’s caseload administration': 'إدارة أعباء قضايا محامٍ مشغول',
  'Take on paralegal case-work responsibilities': 'تحمل مسؤوليات قضية معاون قانوني',
  'Manage matter workflows across a team': 'إدارة تدفقات القضايا عبر فريق',
  'Move into legal operations or training': 'التحول إلى العمليات القانونية أو التدريب',
  'Own the contract lifecycle model and the risk it manages': 'تحمل مسؤولية نموذج دورة حياة العقد والمخاطر التي يديرها',
  'Lead commercial legal operations': 'قيادة العمليات القانونية التجارية',
  'Own the compliance framework and the regulator relationship': 'تحمل مسؤولية إطار الامتثال والعلاقة مع المنظم',
  'Lead the compliance and ethics function': 'قيادة وظيفة الامتثال والأخلاق',
  // Business
  'Own the enterprise risk framework': 'تحمل مسؤولية إطار المخاطر المؤسسي',
  'Advise the board and the executive on risk appetite': 'تقديم المشورة لمجلس الإدارة والتنفيذي بشأن ميل المخاطرة',
  // Finance & Accounting
  'Manage a portfolio of client accounts': 'إدارة محفظة حسابات العملاء',
  'Move into advisory and account preparation': 'التحول إلى الاستشارات وإعداد الحسابات',
  'Lead an audit engagement and its team': 'قيادة مهمة تدقيق وفريقها',
  'Own the quality and methodology of the practice': 'تحمل مسؤولية الجودة والمنهجية في الممارسة',
  // Engineering & Manufacturing
  'Set technical direction for a product portfolio': 'وضع التوجيه التقني لمحفظة منتجات',
  'Lead multi-disciplinary engineering programmes': 'قيادة برامج هندسية متعددة التخصصات',
  'Lead design of major infrastructure': 'قيادة تصميم البنية التحتية الرئيسية',
  'Set technical standards and mentor engineers': 'وضع المعايير التقنية وتوجيه المهندسين',
  'Lead power or controls strategy across a site': 'قيادة استراتيجية الطاقة أو التحكم عبر موقع',
  'Set technical standards and lead major projects': 'وضع المعايير التقنية وقيادة المشاريع الكبرى',
  'Set process strategy across plants': 'وضع استراتيجية العمليات عبر المصانع',
  'Lead operations and engineering programmes': 'قيادة عمليات وبرامج الهندسة',
  'Set the quality strategy across the organisation': 'وضع استراتيجية الجودة عبر المؤسسة',
  'Lead quality and certification across multiple sites': 'قيادة الجودة والشهادة عبر مواقع متعددة',
  'Lead a portfolio and win work': 'قيادة محفظة وفوز بعمل',
  'Set design direction across the practice': 'وضع اتجاه التصميم عبر الممارسة',

  // --- Seniority levels ---
  'Entry': 'مبتدئ',
  'Entry-Mid': 'مبتدئ إلى متوسط',
  'Mid': 'متوسط',
  'Senior': 'خبير',
  'Lead': 'قيادي',

  // --- Roadmap engine: category labels ---
  'Technical Foundations': 'الأسس التقنية',
  'Analytical & Research Practice': 'الممارسة التحليلية والبحثية',
  'Business & Commercial Acumen': 'الذكاء الأعمالي والتجاري',
  'Communication & Collaboration': 'التواصل والتعاون',
  'Leadership & Influence': 'القيادة والتأثير',
  'Tooling & Platforms': 'الأدوات والمنصات',
  'Domain Knowledge': 'المعرفة بالمجال',
  'Ways of Working': 'أساليب العمل',

  // --- Roadmap engine: category descriptions ---
  'Build the hands-on technical grounding the role is hired for.': 'ابنِ الأساس التقني العملي الذي يُوظَّف من أجله هذا الدور.',
  'Prove you can turn ambiguous evidence into a clear recommendation.': 'أثبت قدرتك على تحويل الأدلة الغامضة إلى توصية واضحة.',
  'Connect the work to value the business is measured on.': 'اربط العمل بالقيمة التي يُقاس عليها أداء الأعمال.',
  'Become the person who can move a room and write a decision memo.': 'كن الشخص الذي يغيّر مسار النقاش ويصيغ مذكرة قرار.',
  'Take ownership beyond your own tasks and influence without authority.': 'تحمّل المسؤولية بما يتجاوز مهامك الشخصية، وأحدث الأثر دون سلطة رسمية.',
  'Get fluent in the specific tools the team expects you to open on day one.': 'أتقن الأدوات المحددة التي يتوقع منك الفريق فتحها في يومك الأول.',
  'Learn the language, constraints and rules of the industry you are entering.': 'تعلّم لغة القطاع وقيوده وقواعده الذي تدخله.',
  'Build the working habits that make the rest of the plan stick.': 'ابنِ عادات العمل التي تجعل بقية الخطة قابلة للاستمرار.',

  // --- Roadmap engine: phase titles ---
  'Foundations': 'الأسس',
  'Core Delivery': 'التسليم الأساسي',
  'Advanced Practice': 'الممارسة المتقدمة',
  'Market Readiness': 'الجاهزية لسوق العمل',

  // --- Roadmap engine: phase descriptions ---
  'Get the skills you have no rating for onto the board first. Nothing later can be assessed until these exist.': 'ضع المهارات التي لا تملك لها تقييماً على اللوحة أولاً؛ فلا يمكن تقييم ما بعدها قبل وجودها.',
  'Turn the foundations into delivery. These are the skills a hiring manager will actually probe in the first round.': 'حوّل الأسس إلى تسليم فعلي؛ فهذه هي المهارات التي يختبرها مسؤول التوظيف فعلياً في الجولة الأولى.',
  'Move from doing the work to owning it. This is the band that separates a practitioner from a senior one.': 'انتقل من إنجاز العمل إلى امتلاكه؛ هذا هو المستوى الذي يفصل الممارس عن الخبير.',
  'Make the career real: certifications, proof of work, and the ability to talk about it under pressure.': 'اجعل المسار المهنية واقعياً: شهادات معتمدة، وأدلة عمل، والقدرة على الحديث عنها تحت الضغط.',

  // --- Roadmap engine: stage titles ---
  'Practical Application': 'التطبيق العملي',
  'Capstone Portfolio Projects': 'مشاريع التخرج ومحفظة الأعمال',
  'Evidence Verification & Interview Prep': 'التحقق من الأدلة والتحضير للمقابلات',

  // --- Roadmap engine: milestone titles ---
  'Stretch the Role': 'توسيع نطاق الدور',
  'Credibility and Proof': 'المصداقية والدليل',
  'Produce one piece of evidence': 'أنتج دليلاً واحداً',
  'Practise the interview loop': 'تدريب على دورة المقابلة',

  // --- Roadmap engine: inline sentences ---
  'Be credible and hireable for this role.': 'كن مقنعاً وقابلاً للتوظيف في هذا الدور.',
  'Reach the level this role expects and prove it.': 'ابلغ المستوى الذي يتوقعه هذا الدور وأثبته.',
  'You already meet the role requirements recorded for this stage, so this step is about applying them in a real setting.': 'أنت تستوفي بالفعل متطلبات الدور المسجّلة في هذه المرحلة، لذا تركز هذه الخطوة على تطبيقها في سياق واقعي.',
  'Your recorded skills already cover the core requirement for this stage, so this step focuses on real-world application.': 'مهاراتك المسجّلة تغطي بالفعل المتطلب الأساسي في هذه المرحلة، لذا تركز هذه الخطوة على التطبيق في العالم الحقيقي.',

};
