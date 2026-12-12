/**
 * Arabic for the first-run guide.
 *
 * The guide is the first thing a new account reads, so these are the lines
 * with the least room to be wrong: they are written in Egyptian Arabic, the
 * way the character actually talks, while the titles stay in the product's
 * own register. Nothing here counts anything or mentions a limit: the product
 * is free, and a first screen that talks about credits is a first screen that
 * makes someone wonder what they are about to be charged for.
 */

export const firstRunGuideAr: Record<string, string> = {
  'Getting started guide': 'دليل البداية',

  // Buttons and chrome
  Skip: 'تخطي',
  Next: 'التالي',
  "Let's start": 'يلا نبدأ',

  // Card 1
  'Welcome to Aionvia': 'أهلاً بيك في أيونيفيا',
  "I'm with you from the first step to the offer. Give me half a minute and I'll show you where everything is. Everything here is free.":
    'أنا معاك من أول خطوة لحد العرض الوظيفي. نص دقيقة وأوريك المكان كله، وكل حاجة هنا مجانية.',

  // Card 2
  'Start from where you are': 'ابدأ من اللي انت فيه',
  'Student, graduate, or changing fields: pick your goal and the role you want. Everything after this is built on that one choice.':
    'طالب، خريج، ولا بتغيّر مجالك؟ اختار هدفك والوظيفة اللي عايزها، وكل اللي بعده مبني على الاختيار ده.',

  // Card 3
  "See what you're missing": 'شوف الناقص عليك',
  'We compare what you can already do with what the role asks for, and list what is missing in the order worth closing.':
    'بنقارن اللي بتعرفه بالفعل باللي الوظيفة بتطلبه، ونطلعلك الناقص بالترتيب اللي يستاهل تبدأ بيه.',

  // Card 4
  'One step at a time': 'خطوة ورا خطوة',
  'Your roadmap turns the gaps into steps: the course, the project, the hours. Tick each one off as you go.':
    'خارطة الطريق بتحوّل الناقص لخطوات: الكورس، المشروع، عدد الساعات. علّم على كل خطوة وانت ماشي.',

  // Card 5
  'Your CV, then the job': 'سيرتك، وبعدها التقديم',
  'Your CV is built from what you actually did, and you apply to real jobs and track every application from here.':
    'سيرتك الذاتية بتتبني من اللي عملته انت بجد، وتقدّم بيها على وظائف حقيقية وتتابع كل تقديم من هنا.',

  // The replay entry in Settings
  'The guide will start from the beginning.': 'الدليل هيبدأ من الأول.',

  // The setup flow's own chrome
  of: 'من',
  'Skip for now': 'تخطي دلوقتي',

  // The sign-in dialog, which is the first screen a returning visitor meets
  // and the last one before a new account exists.
  'Sign in to Aionvia': 'الدخول على أيونيفيا',
  'Create Your Account': 'اعمل حسابك',
  'Reset Password': 'استعادة كلمة المرور',
  'Continue with Google': 'كمّل بحساب جوجل',
  'Continue with LinkedIn': 'كمّل بحساب لينكدإن',
  'Continue with GitHub': 'كمّل بحساب GitHub',
  'Redirecting…': 'جاري التحويل…',
  'or continue with email': 'أو كمّل بالإيميل',
  'Processing...': 'لحظة واحدة…',
  'Sign In': 'دخول',
  'Create Account': 'اعمل الحساب',
  'Send Reset Link': 'ابعت لينك الاستعادة',
  "Don't have an account yet?": 'لسه معندكش حساب؟',
  'Already registered?': 'عندك حساب بالفعل؟',

  // The two-step screen tours
  'Got it': 'تمام',
  'What you are missing': 'الناقص عليك',
  'Every skill your role needs, sorted by how much it is holding you back.':
    'كل مهارة الوظيفة محتاجاها، مرتبة حسب اللي مأخّرك أكتر.',
  'Start here today': 'ابدأ من هنا النهاردة',
  'The one step worth doing today; the rest can wait.':
    'الخطوة الوحيدة اللي تستاهل النهاردة، والباقي يستنى.',
  'Your plan, in order': 'خطتك بالترتيب',
  'The phases come from the role you picked, and the steps from the skills you are missing.':
    'المراحل جاية من الوظيفة اللي اخترتها، والخطوات من المهارات اللي ناقصة عليك.',
  'One task at a time': 'مهمة واحدة في المرة',
  'Each task says which skill it closes, how long it takes, and what to do.':
    'كل مهمة بتقول بتقفل أنهي مهارة، بتاخد وقت قد إيه، وبتعمل إيه.',
  'Why this course': 'الكورس ده ليه',
  'Every course here closes a gap in your own profile, and says which one.':
    'كل كورس هنا بيقفل فجوة في ملفك انت، وبيقول هي أنهي فجوة.',
  'Take it, then rate yourself': 'خده وقيّم نفسك بعده',
  'Finish it, rate the skill, and your readiness moves.':
    'خلّصه، قيّم المهارة، وجاهزيتك هتتحرك.',
  'Your CV, from your data': 'سيرتك من بياناتك',
  'Assembled from what you entered: experience, skills, projects, courses.':
    'بتتبني من اللي انت دخّلته: خبرات ومهارات ومشاريع وكورسات.',
  'One CV per job': 'سيرة لكل وظيفة',
  'Tailor a copy for a role without ever overwriting the original.':
    'ظبّط نسخة لوظيفة معينة من غير ما تلمس الأصل.',
  // The setup flow: the step names and the welcome step. The rest of the
  // fifteen steps' body copy is still English and is the next piece of work.
  "Let's build your career path": 'لنبنِ مسارك المهني',
  'Aionvia works from one thing: the career you pick. Everything else — your roadmap, the courses, the projects, the volunteering and your CV — is built from the role you choose and the skills you actually have.':
    'أيونيفيا مبنية على حاجة واحدة: الوظيفة اللي تختارها. كل الباقي — خارطة الطريق والكورسات والمشاريع والتطوع وسيرتك الذاتية — بيتبني من الوظيفة اللي اخترتها والمهارات اللي عندك بالفعل.',
  'Pick the role you are aiming at': 'اختار الوظيفة اللي بتحاول توصلها',
  'Tell us what you can already do': 'قول لنا انت بتعرف تعمل إيه دلوقتي',
  'Get a roadmap built from your real gaps': 'هتاخد خارطة طريق مبنية على الناقص عندك',
  'Find the courses, projects and volunteering that close them':
    'لاقي الكورسات والمشاريع والتطوع اللي بيقفلوا الناقص ده',
  'Assemble a CV from what you have actually done': 'اجمع سيرتك من اللي عملته انت بجد',

  // Step names
  Welcome: 'أهلاً بيك',
  'Your direction': 'اتجاهك',
  'Your goal': 'هدفك',
  'Your target role': 'الوظيفة اللي مستهدفها',
  'Skill assessment': 'تقييم المهارات',
  'Your skill gap': 'الناقص عندك',
  'Your roadmap': 'خارطة طريقك',
  Learning: 'التعلّم',
  'Projects & volunteering': 'المشاريع والتطوع',
  'Your CV': 'سيرتك الذاتية',
  'Find jobs': 'لاقي وظايف',
  'Applications and cover letters': 'التقديمات وخطابات التقديم',
  'AI assistant': 'المساعد الذكي',
  'Progress and next actions': 'التقدم والخطوة اللي بعدها',
  'Notifications, settings and help': 'التنبيهات والإعدادات والمساعدة',

  // The delete-account dialog. The word it asks for is a literal the code
  // compares against, so it is never translated — only the sentence around it.
  'below:': 'تحت:',
  'Deleting...': 'بيتحذف…',
  'Permanently Delete': 'احذف نهائيًا',

  // The two choices a new candidate makes first: who they are and what they
  // are aiming at. These were English under an Arabic heading.
  Student: 'طالب',
  'Fresh Graduate': 'خريج جديد',
  'Working Professional': 'موظف شغّال',
  'Career Switcher': 'بغيّر مجالي',
  Exploring: 'بستكشف',
  'Focusing on fundamentals, first internships, coursework, and portfolio building.':
    'بتبني الأساسيات، وبتحاول تجيب أول تدريب، وبتجهز أول بورتفوليو.',
  'Recent graduate bridging academic knowledge to industry expectations.':
    'لسه متخرج، وبتقرب اللي درسته في الكلية من اللي السوق بيطلبه.',
  'Currently employed and looking for promotion, higher impact, or specialization.':
    'شغّال دلوقتي، وعايز تترقى أو تتعمق في تخصص.',
  'Transitioning from another domain with valuable transferable skills.':
    'جاي من مجال تاني، ومهاراتك القديمة ليها قيمة هنا.',
  'Unsure of your final direction and looking to compare viable career paths.':
    'لسه مش محدد، وعايز تقارن مسارات مختلفة قبل ما تقرر.',
  'Land First Full-Time Job': 'تلاقي أول شغلانة فُل تايم',
  'Secure a Summer Internship': 'تجيب تدريب صيفي',
  'Get Promoted to Mid/Senior': 'تترقى لمستوى متوسط أو سينيور',
  'Transition into Tech / New Field': 'تدخل مجال التقنية أو مجال جديد',
  'Become a Deep Domain Specialist': 'تبقى متخصص عميق في مجالك',
  'Move into Engineering / Product Management': 'تنقل لهندسة أو إدارة منتج',
  'Build a Verifiable Portfolio': 'تبني بورتفوليو حقيقي',
  'Build a Freelance Practice': 'تبني شغل فريلانس',
  'Explore & Compare Roles': 'استكشف وقارن وظايف',
  'Set a Custom Goal': 'حدد هدفك انت',

  // The last strings the Arabic interface was still showing in English on the
  // screens a new account meets. Brand names, acronyms and placeholder
  // examples are deliberately left alone.
  "Today's Next Step": 'خطوة النهاردة',
  "Skills In The Job's Order": 'المهارات بترتيب الوظيفة',
  about: 'حوالي',
  estimated: 'تقديري',
  permissions: 'الصلاحيات',
  you: 'انت',
  'Where the target role’s skills actually stand.': 'مكان مهارات الوظيفة المستهدفة عندك فعليًا.',
  answered: 'تمت الإجابة',
  questions: 'أسئلة',
  turns: 'جولات',
  courses: 'كورسات',
  tasks: 'مهام',
  actions: 'خطوات',
  action: 'خطوة',
  days: 'أيام',
  milestones: 'محطات',
  "What's Blocking You?": 'إيه اللي واقف في طريقك؟',
  "Click 'Generate New Draft' or edit your summary text...": 'اضغط «اعمل مسودة جديدة» أو عدّل نص الملخص...',
  "What You're Building": 'اللي بتبنيه',
  "What You're Missing": 'الناقص عندك',
  "Where You're Applying": 'بتقدّم فين',
  "Where You're Going": 'رايح فين',
  'Aionvia helps you discover where you’re going, what you’re missing, and what to do next — from your first skill to your next opportunity.':
    'أيونيفيا بتساعدك تعرف انت رايح فين، وناقصك إيه، وتعمل إيه بعد كده — من أول مهارة لحد فرصتك الجاية.',

  // The paragraphs that were still raw text in the setup flow.
  'Select the career persona that best matches your current life stage, and tell us your current title and where you are based.':
    'اختار اللي يشبه وضعك دلوقتي، وقول لنا مسمّاك الحالي وانت مقيم فين.',
  'A project and a volunteering stint are worth more on a CV than another certificate. Both are tracked here, and both feed your CV.':
    'مشروع واحد وتطوع واحد بيفرقوا في السيرة أكتر من شهادة كمان. الاتنين بيتسجلوا هنا، والاتنين بيروحوا لسيرتك.',
  'Assembled from the experience, skills, projects, volunteering and courses you have entered. Nothing is invented to fill a gap.':
    'بتتبني من الخبرات والمهارات والمشاريع والتطوع والكورسات اللي انت دخّلتها. مفيش حاجة متألفة تملأ فراغ.',

  'This will irreversibly purge your profile, skills, roadmap milestones, project evidence, applications, and interview data from the persistent server database.':
    'ده هيمسح نهائيًا ملفك ومهاراتك ومحطات خارطة طريقك وإثباتات مشاريعك وتقديماتك وبيانات المقابلات من قاعدة البيانات.',

  // The tour's step copy. It was English inside the Arabic interface: the
  // coverage check could not see it because each line reaches t() through a
  // ternary rather than as a bare literal, so nothing flagged it.
  'Start at Dashboard, then open Roadmap or Progress for the detailed view.':
    'ابدأ من لوحة النظرة العامة، وبعد كده افتح خارطة الطريق أو الإنجازات والتقدم لو حابب تشوف التفاصيل.',
  'Your Dashboard and Progress views help you see completed roadmap tasks, current priorities, and practical next actions. Update progress as you build evidence.':
    'لوحة النظرة العامة وشاشة الإنجازات والتقدم بيوروك مهام خارطة الطريق اللي خلّصتها، وأولوياتك دلوقتي، والخطوات العملية اللي بعدها. وحدّث تقدمك كل ما تجمع دليل.',
  'Open Jobs from the main navigation.': 'افتح الوظايف من القائمة الرئيسية.',
  'Browse the Jobs area for opportunities that fit your target role. Save roles you want to return to and compare them against your skills and CV.':
    'اتفرج على قسم الوظايف للفرص اللي تناسب الوظيفة اللي مستهدفها. واحفظ أي وظيفة عايز ترجع لها وقارنها بمهاراتك وسيرتك.',
  'Open Applications from the main navigation; cover letters are available in the application workflow.':
    'افتح التقديمات من القائمة الرئيسية؛ وخطابات التقديم موجودة جوه مسار التقديم.',
  'Track each application in Applications, and create a cover letter for a specific role. Keep the job description with the application so you can revisit your preparation.':
    'تابع كل تقديم في التقديمات، واعمل خطاب تقديم لوظيفة معيّنة. وسيب وصف الوظيفة مع التقديم عشان ترجع لتحضيرك بعدين.',
  'Use the AI assistant from the Copilot button when you want help planning, understanding a skill gap, or preparing career materials. Review its suggestions before using them.':
    'استخدم المساعد الذكي من زر المساعد لما تحتاج مساعدة في التخطيط، أو تفهم فجوة في مهاراتك، أو تجهز موادك المهنية. وراجع اقتراحاته قبل ما تستخدمها.',
  'Use the Copilot button in the app shell.': 'استخدم زر المساعد في واجهة التطبيق.',
  'Open Notifications or Settings from the app navigation.':
    'افتح الإشعارات أو الإعدادات من قائمة التطبيق.',
  'Notifications keep important account updates visible. Settings is where you can manage preferences and reopen this tour using “Show me around again”.':
    'الإشعارات بتخليك شايف تحديثات حسابك المهمة. ومن الإعدادات تدير تفضيلاتك وتفتح الجولة دي تاني من «أرشدني مجدداً».',
};
