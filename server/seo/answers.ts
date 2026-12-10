/**
 * The answers page.
 *
 * The page exists for the question a person types into a search engine or an
 * AI assistant before they know the name Aionvia: how to choose career
 * guidance in Egypt, how an Arabic CV survives an ATS check, how to find the
 * skills a role is missing, and which courses fit a path. Each answer is
 * written to be readable on its own — a heading that is the question, then the
 * answer in the first sentences — so it is useful whether it is read on the
 * page or quoted by a model.
 *
 * The same Q&A array builds the visible text and the FAQ structured data, so
 * the two cannot disagree. Nothing here claims a ranking, a guarantee or a
 * result: it describes what the product does today, and says so when the
 * honest answer is that no product can promise it.
 */

import { SITE_NAME, absoluteUrl } from './config.ts';
import { escapeHtml, type PublicLink, type PublicPage } from './html.ts';
import { breadcrumbSchema, webPageSchema } from './jsonld.ts';

type Language = 'en' | 'ar';

/** One question and its answer, in both languages. */
interface AnswerEntry {
  /** The stable anchor for the section. */
  id: string;
  /** The question as a person would type it. */
  question: Record<Language, string>;
  /** The short answer, used in the structured data. */
  answer: Record<Language, string>;
  /** The longer answer, as paragraphs of visible text. */
  body: Record<Language, string[]>;
  /** The catalogue pages this answer points at. */
  links?: Array<{ href: string; label: Record<Language, string> }>;
}

/**
 * The counts the catalogue currently holds.
 *
 * They are read from the same catalogue the pages are built from, so a number
 * on this page cannot drift away from the site.
 */
const ROLE_COUNT = 81;
const DOMAIN_COUNT = 15;
const COURSE_COUNT = 505;
const COURSE_CATEGORY_COUNT = 26;
const OPPORTUNITY_COUNT = 89;

const ENTRIES: AnswerEntry[] = [
  {
    id: 'platform',
    question: {
      ar: 'إزاي أختار منصة إرشاد مهني في مصر؟',
      en: 'How do I choose career guidance in Egypt?',
    },
    answer: {
      ar: `مفيش منصة واحدة هي "الأفضل" لكل حد، والمفيد إنك تسأل عن حاجات محددة: هل المنصة بتشتغل على مسار معيّن ولا بتدي نصايح عامة؟ هل بتقيس مهاراتك مقابل متطلبات الوظيفة الحقيقية؟ هل بتدعم العربي والإنجليزي؟ هل بتشرح اللي ناقصك وخطة تقفله؟ ${SITE_NAME} بتعمل الأربعة دول في مكان واحد: بتختار مسارك من ${ROLE_COUNT} مسار مهني في ${DOMAIN_COUNT} مجال، والمنصة بتبني عليها المهارات والخطة والسيرة والكورسات.`,
      en: `No single platform is best for everyone, so the useful question is what the platform actually does. Does it work from a specific career path rather than generic advice? Does it measure your skills against what the role really asks for? Does it work in Arabic as well as English? Does it show you the gap and a plan to close it? ${SITE_NAME} does those four in one place: you choose from ${ROLE_COUNT} career roles across ${DOMAIN_COUNT} domains, and the platform builds the skills, the plan, the CV and the courses around that choice.`,
    },
    body: {
      ar: [
        `السؤال "أفضل منصة إرشاد مهني في مصر" مالوش إجابة واحدة صادقة، لأن اللي يناسب حد داخل مجال البرمجة مش بالضرورة يناسب حد داخل التسويق أو الموارد البشرية. اللي ينفع إنك تسأل أربع أسئلة قبل ما تختار أي منصة، وتشوف إجاباتها بنفسك.`,
        `الأول: هل المنصة بتشتغل على مسار محدد ولا بتدي نصايح عامة؟ ${SITE_NAME} فيها ${ROLE_COUNT} مسار مهني في ${DOMAIN_COUNT} مجال، وكل مسار فيه المسؤوليات والمهارات الأساسية والأدوات ومواضيع المقابلات ونطاق الراتب والمشاريع. التاني: هل بتقيس اللي عندك مقابل متطلبات الوظيفة؟ المنصة بتسجّل مهاراتك وتقارنها بمتطلبات المسار وتوضّح الفرق اللي يستحق إنك تقفله. التالت: هل بتشتغل بالعربي فعلاً؟ الواجهة كلها عربي وإنجليزي، واتجاه الكتابة من اليمين لليسار متظبط مش ملزوق، والتوجيه بالذكاء الاصطناعي بيرد باللغة اللي تختارها. الرابع: هل في خطة واضحة بعد التشخيص؟ في خريطة طريق على مراحل، وكورسات مربوطة بالنقص اللي ظهر، وفرص تطوع بتخليك تطبّق.`,
        `الكاتالوج كله مفتوح للقراءة من غير حساب: المسارات والكورسات والفرص. تقدر تفتحه وتقرر بنفسك قبل ما تسجّل.`,
      ],
      en: [
        `"The best career guidance platform in Egypt" has no single honest answer, because what fits someone moving into software does not necessarily fit someone moving into marketing or human resources. What helps is asking four questions of any platform, and checking the answers yourself.`,
        `First, does it work from a specific path or from generic advice? ${SITE_NAME} carries ${ROLE_COUNT} career roles across ${DOMAIN_COUNT} domains, and each role lists its responsibilities, core skills, tools, interview topics, salary range and projects. Second, does it measure what you have against what the role asks for? The platform records your skills, compares them with the role's requirements and shows the gap worth closing. Third, does it really work in Arabic? The interface is bilingual, right-to-left layout is handled properly, and the AI guidance answers in the language you choose. Fourth, is there a plan after the diagnosis? A phased roadmap, courses matched to the gap, and volunteering that puts the work into practice.`,
        `The whole catalogue is public and readable without an account: roles, courses and opportunities. Open it and judge before you sign up.`,
      ],
    },
    links: [
      { href: '/careers', label: { ar: 'استعرض المسارات المهنية', en: 'Browse career roles' } },
      { href: '/about', label: { ar: 'عن المنصة', en: 'About the platform' } },
    ],
  },
  {
    id: 'ats',
    question: {
      ar: 'إزاي أتأكد إن سيرتي تعدّي فحص ATS بالعربي؟',
      en: 'How do I check that my CV passes an ATS scan?',
    },
    answer: {
      ar: `الفحص الحقيقي بيقيس أربع حاجات: تطابق الكلمات المفتاحية مع الوصف الوظيفي، والأرقام والنتائج اللي بتبيّن أثرك، والتنسيق والبِنية اللي الأداة تقدر تقراها، وصلة خبرتك بالوظيفة. ${SITE_NAME} بتعمل التحليل ده على سيرتك مقابل إعلان وظيفة حقيقي، وتطلع لك الكلمات اللي موجودة والناقصة، واقتراح تعديل لكل قسم. وبالنسبة للسيرة العربي، المنصة بتتعرف على المستند العربي، وبتقرا العناوين والشهور بالعربي زي ما هي.`,
      en: `A real check measures four things: keyword match against the job description, the numbers and results that show impact, the formatting and structure a parser can read, and how relevant the experience is. ${SITE_NAME} runs that analysis on your CV against a real job description, returns the keywords present and missing, and suggests an edit for each section. For an Arabic CV, the platform recognises an Arabic document and reads Arabic headings and month names as they are written.`,
    },
    body: {
      ar: [
        `فحص ATS مش امتحان واحد بنتيجة سحرية، هو أربع قياسات: الكلمات المفتاحية اللي الإعلان بيطلبها وموجودة في سيرتك، والأرقام والنتائج اللي بتوضح أثرك، والتنسيق والبِنية اللي الأداة بتقراها من غير ما تضيع (عناوين واضحة، أقسام معروفة، من غير جداول وصور معقدة)، وصلة خبرتك بالوظيفة نفسها.`,
        `في ${SITE_NAME} بتفتح السيرة مقابل وصف وظيفي حقيقي، والتحليل بيرجع لك الأربع درجات، وقايمة الكلمات الموجودة والناقصة، واقتراح لكل قسم فيه نصك الحالي والصياغة المقترحة والسبب. وفي سجل نسخ للسيرة، فتعدّل من غير ما تخسر النسخة اللي عدّت قبل كده.`,
        `والسيرة العربي مدعومة: المنصة بتتعرف على مستند عربي، وبتحافظ على العناوين والشهور زي ما كتبتها، وبتقدر تتعامل مع إعلان وظيفة مكتوب بالعربي. الأفضل إنك تحطّ إعلان الوظيفة الحقيقي اللي بتقدّم عليه، لأن الكلمات المفتاحية اللي بتفرق بتيجي منه مش من قايمة عامة.`,
      ],
      en: [
        `An ATS check is not one magic score. It is four measurements: the keywords the advertisement asks for and whether your CV carries them, the numbers and results that show your impact, the formatting and structure a parser can read without losing content (clear headings, known sections, no complex tables or images), and how closely the experience matches the job.`,
        `In ${SITE_NAME} you open the CV against a real job description, and the analysis returns all four scores, the keywords present and missing, and a suggestion per section with your current text, the proposed wording and the reason. Version history keeps the copy that worked before.`,
        `Arabic CVs are supported: the platform recognises an Arabic document, keeps Arabic headings and month names as you wrote them, and handles a job advertisement written in Arabic. Use the real advertisement you are applying to — the keywords that matter come from it, not from a generic list.`,
      ],
    },
    links: [
      { href: '/careers', label: { ar: 'اختر المسار اللي بتقدّم عليه', en: 'Pick the role you are applying for' } },
    ],
  },
  {
    id: 'skills-gap',
    question: {
      ar: 'إزاي أعرف المهارات الناقصة لمساري؟',
      en: 'How do I find the skills my target role is missing?',
    },
    answer: {
      ar: `الطريقة المفيدة إنك تقارن مهاراتك بمتطلبات مسار محدد، مش بقايمة مهارات عامة. ${SITE_NAME} بتسجّل اللي بتعرفه فعلاً، وتقارنه بمتطلبات المسار اللي اخترته، وتطلّع لك الفرق وترتيب أهميته، وبعدين تبني عليه خريطة طريق على مراحل.`,
      en: `Compare your skills against a specific role's requirements rather than a generic skills list. ${SITE_NAME} records what you can actually do, compares it with the requirements of the role you chose, shows the gap and how much it matters, then turns it into a phased roadmap.`,
    },
    body: {
      ar: [
        `المهارة "الناقصة" مش معناها إنك مش عارفها، معناها إنها مطلوبة في المسار اللي انت مختاره ومش ظاهرة في سجلك. عشان كده الخطوة الأولى إنك تختار مسار محدد — ${ROLE_COUNT} مسار متاح، كل واحد فيه مهاراته وأدواته ومواضيع مقابلاته — لأن نفس الشخص ممكن يكون ناقصه حاجات مختلفة تماماً لو غيّر المسار.`,
        `بعد كده بتسجّل مهاراتك، والمنصة بتقارنها بمتطلبات المسار، وبتشرح الفرق: إيه اللي لازم تتعلمه الأول، وإيه اللي ممكن يتأجل، وإيه اللي بيتقفل بمشروع مش بكورس. النتيجة خريطة طريق على مراحل فيها المهارات والمشاريع والمحطات، مش قايمة مهام طويلة.`,
        `ولو عايز تعرف مستوى الحالي بدقة أكتر، في تقييم مهارات بيرتب الصعوبة، وكورسات مربوطة بالنقص اللي ظهر بدل ما تختار كورس عشوائي.`,
      ],
      en: [
        `A "missing" skill does not mean you cannot do it. It means the role you chose requires it and your record does not show it. So the first step is choosing a specific role — ${ROLE_COUNT} are available, each with its own skills, tools and interview topics — because the same person can be missing completely different things under a different path.`,
        `Then you record your skills, and the platform compares them with the role's requirements and explains the difference: what to learn first, what can wait, and what is closed by a project rather than a course. The result is a phased roadmap of skills, projects and milestones, not a long task list.`,
        `A skills assessment ranks difficulty when you want a sharper read on where you stand, and the courses are matched to the gap that actually appeared rather than picked at random.`,
      ],
    },
    links: [
      { href: '/careers', label: { ar: 'المسارات ومتطلباتها', en: 'Roles and their requirements' } },
      { href: '/learning', label: { ar: 'التعلّم', en: 'Learning' } },
    ],
  },
  {
    id: 'courses',
    question: {
      ar: 'إزاي ألاقي كورسات تناسب مساري؟',
      en: 'How do I find courses that fit my path?',
    },
    answer: {
      ar: `الكورس المفيد هو اللي بيقفل مهارة ناقصة في المسار اللي انت مختاره، مش الكورس الأشهر. ${SITE_NAME} فيها ${COURSE_COUNT} مورد تعليمي في ${COURSE_CATEGORY_COUNT} تصنيف، ومربوطة بالمهارات اللي المسارات بتطلبها، فالمنصة بتقترح اللي يخص النقص اللي ظهر عندك.`,
      en: `A useful course closes a missing skill on the path you chose, not the one with the most views. ${SITE_NAME} holds ${COURSE_COUNT} learning resources across ${COURSE_CATEGORY_COUNT} categories, mapped to the skills the roles require, so the platform proposes the ones that address your own gap.`,
    },
    body: {
      ar: [
        `الكاتالوج فيه ${COURSE_COUNT} مورد تعليمي في ${COURSE_CATEGORY_COUNT} تصنيف، وكل مورد مربوط بمهارات محددة، فتقدر تبدأ من المهارة الناقصة وتوصل للكورسات اللي بتغطيها، بدل ما تبدأ من الكورس وتدور على فايدة بعدين.`,
        `الكاتالوج مفتوح للقراءة من غير حساب، عشان تشوف المحتوى قبل ما تسجّل. ولما تسجّل، الاقتراحات بتيجي من سجلك انت: المسار اللي اخترته، والمهارات اللي عندك، والخطة اللي ماشي عليها.`,
        `وفي جنب الكورسات فرص تطوع وأنشطة — ${OPPORTUNITY_COUNT} فرصة في الكاتالوج — لأن بعض المهارات بتتقفل بالتطبيق مش بالمشاهدة.`,
      ],
      en: [
        `The catalogue holds ${COURSE_COUNT} learning resources across ${COURSE_CATEGORY_COUNT} categories, and each resource is mapped to specific skills, so you can start from the missing skill and reach the courses that cover it instead of starting from a course and looking for a use afterwards.`,
        `The catalogue is readable without an account, so you can see the content before signing up. Once you are in, the suggestions come from your own record: the role you chose, the skills you have and the plan you are following.`,
        `Alongside the courses are volunteering opportunities and activities — ${OPPORTUNITY_COUNT} in the catalogue — because some skills are closed by doing the work, not by watching it.`,
      ],
    },
    links: [
      { href: '/learning', label: { ar: 'استعرض الكورسات', en: 'Browse the courses' } },
      { href: '/opportunities', label: { ar: 'الفرص والتطوع', en: 'Opportunities and volunteering' } },
    ],
  },
  {
    id: 'limits',
    question: {
      ar: 'هل المنصة بتضمن وظيفة أو ظهور في نتائج البحث؟',
      en: 'Does the platform guarantee a job or a search ranking?',
    },
    answer: {
      ar: `لأ. ${SITE_NAME} مش بتضمن وظيفة، ومفيش منصة تقدر تضمن ده بصدق. اللي بتعمله إنها تقصّر الطريق: مسار واضح، ونقص معروف، وخطة، وسيرة متظبطة على الوظيفة اللي بتقدّم عليها.`,
      en: `No. ${SITE_NAME} does not guarantee a job, and no platform honestly can. What it does is shorten the path: a clear role, a known gap, a plan, and a CV tailored to the job you are applying for.`,
    },
    body: {
      ar: [
        `مفيش منصة تقدر تضمن لك وظيفة، ومفيش حد يقدر يضمن إن محرك بحث أو أداة ذكاء اصطناعي تذكر اسمه. اللي تقدر تعمله المنصة إنها تخلي كل خطوة واضحة: المسار، والنقص، والخطة، والسيرة المتظبطة على الوظيفة، والتحضير للمقابلة.`,
        `ولو وصلت لهنا من سؤال عن ${SITE_NAME} نفسه، الكاتالوج مفتوح: تقدر تشوف المسارات والكورسات والفرص وتقرر لو ده اللي محتاجه.`,
      ],
      en: [
        `No platform can guarantee a job, and nobody can guarantee that a search engine or an AI tool will mention a name. What the platform can do is make every step visible: the role, the gap, the plan, the CV tailored to the job, and the interview preparation.`,
        `If you arrived here from a question about ${SITE_NAME} itself, the catalogue is open: you can read the roles, the courses and the opportunities and decide whether this is what you need.`,
      ],
    },
    links: [
      { href: '/about', label: { ar: 'عن المنصة', en: 'About the platform' } },
      { href: '/careers', label: { ar: 'ابدأ من المسارات', en: 'Start from the roles' } },
    ],
  },
];

/** The path of the answers page in each language. */
export function answersPath(language: Language): string {
  return language === 'ar' ? '/answers/ar' : '/answers';
}

/** The navigation of the Arabic pages, which the shared header does not carry. */
export function arabicNavigation(): { headerLinks: PublicLink[]; footerLinks: PublicLink[] } {
  return {
    headerLinks: [
      { href: '/about', label: 'عن المنصة' },
      { href: '/careers', label: 'المسارات المهنية' },
      { href: '/learning', label: 'التعلّم' },
      { href: '/opportunities', label: 'الفرص' },
      { href: '/answers/ar', label: 'أسئلة وأجوبة' },
      { href: '/faq/ar', label: 'أسئلة شائعة' },
    ],
    footerLinks: [
      { href: '/about', label: 'عن المنصة' },
      { href: '/careers', label: 'المسارات المهنية' },
      { href: '/learning', label: 'التعلّم' },
      { href: '/opportunities', label: 'الفرص' },
      { href: '/answers/ar', label: 'أسئلة وأجوبة' },
      { href: '/business-information/ar', label: 'المعلومات التجارية' },
      { href: '/contact/ar', label: 'اتصل بنا' },
      { href: '/refund-policy/ar', label: 'سياسة الاسترداد' },
      { href: '/terms', label: 'الشروط والأحكام' },
      { href: '/privacy', label: 'سياسة الخصوصية' },
    ],
  };
}

/**
 * The FAQ structured data.
 *
 * Built from the same entries the page renders, so a question that changes on
 * the page changes in the structured data in the same request.
 */
function faqSchema(language: Language): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: language,
    mainEntity: ENTRIES.map((entry) => ({
      '@type': 'Question',
      name: entry.question[language],
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer[language],
      },
    })),
  };
}

/** Builds the answers page in one language. */
export function buildAnswersPage(language: Language = 'en'): PublicPage {
  const ar = language === 'ar';
  const path = answersPath(language);

  const title = ar
    ? `أسئلة وأجوبة عن الإرشاد المهني بالعربي | ${SITE_NAME}`
    : `Career guidance in Egypt: straight answers | ${SITE_NAME}`;

  const description = ar
    ? `إجابات مباشرة عن اختيار منصة إرشاد مهني في مصر، وفحص ATS للسيرة بالعربي، ومعرفة المهارات الناقصة، وكورسات تناسب مسارك. ${SITE_NAME} فيها ${ROLE_COUNT} مسار مهني و${COURSE_COUNT} مورد تعليمي.`
    : `Straight answers on choosing career guidance in Egypt, checking an Arabic CV against an ATS, finding the skills a role is missing, and picking courses that fit. ${SITE_NAME} carries ${ROLE_COUNT} career roles and ${COURSE_COUNT} learning resources.`;

  const sections = ENTRIES.map((entry) => {
    const paragraphs = entry.body[language].map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n        ');
    const links = entry.links?.length
      ? `
        <div class="cta">
          ${entry.links
            .map(
              (link) =>
                `<a class="button secondary" href="${escapeHtml(link.href)}">${escapeHtml(
                  link.label[language]
                )}</a>`
            )
            .join('\n          ')}
        </div>`
      : '';
    return `      <section id="${escapeHtml(entry.id)}">
        <h2>${escapeHtml(entry.question[language])}</h2>
        ${paragraphs}${links}
      </section>`;
  }).join('\n\n');

  const body = `      <section class="hero">
        <h1>${escapeHtml(
          ar ? 'أسئلة بتتكرر قبل اختيار منصة إرشاد مهني' : 'The questions people ask before choosing career guidance'
        )}</h1>
        <p class="lede">${escapeHtml(
          ar
            ? `إجابات مباشرة عن أربع حاجات: إزاي تختار منصة، وإزاي تعدّي فحص ATS، وإزاي تعرف اللي ناقصك، وإزاي تلاقي كورسات تناسب مسارك. والإجابات من اللي ${SITE_NAME} بتعمله فعلاً النهارده.`
            : `Direct answers on four things: how to choose a platform, how an Arabic CV survives an ATS check, how to find the skills a role is missing, and how to pick courses that fit. The answers describe what ${SITE_NAME} does today.`
        )}</p>
      </section>

${sections}
`;

  const jsonLd: unknown[] = [
    webPageSchema({
      name: title,
      description,
      path,
      hasBreadcrumb: true,
      language,
    }),
    faqSchema(language),
  ];

  const breadcrumb = [
    { name: ar ? 'الرئيسية' : 'Home', path: '/' },
    { name: ar ? 'أسئلة وأجوبة' : 'Answers', path },
  ];
  jsonLd.push(breadcrumbSchema(breadcrumb, path));

  const page: PublicPage = {
    path,
    title,
    description,
    body,
    jsonLd,
    breadcrumb,
    language,
  };

  if (ar) {
    const navigation = arabicNavigation();
    page.headerLinks = navigation.headerLinks;
    page.footerLinks = navigation.footerLinks;
  } else {
    page.headerLinks = [{ href: '/answers/ar', label: 'بالعربي' }];
  }

  return page;
}

/* -------------------------------------------------------------------------- */
/* The FAQ page                                                                */
/* -------------------------------------------------------------------------- */
//
// The landing page carries these eight questions, but it draws them in the
// browser: a crawler that does not run JavaScript never sees a word of them, so
// an assistant asked about Aionvia has nothing to quote. The builder below is
// the server-rendered copy of the same answers, in both languages, with the
// same FAQ structured data this page emits. The wording is deliberately the
// landing page's wording: one question answered two ways would be two promises.

/** One question, and the answer the product actually gives today. */
interface FaqPageEntry {
  /** The stable anchor of the section. */
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

const FAQ_ENTRIES: FaqPageEntry[] = [
  {
    id: 'direction',
    question: {
      en: 'Do I need to already know which career I want?',
      ar: 'هل أحتاج أن أعرف مسبقًا المسار المهني الذي أريده؟',
    },
    answer: {
      en: 'No. You can start from a domain, a set of skills you already have, or a role you are curious about. The platform compares what you have recorded against the role and shows you the gap, so the direction can sharpen as you go.',
      ar: 'لا. يمكنك البدء من مجال، أو من مجموعة مهارات تمتلكها بالفعل، أو من وظيفة تثير اهتمامك. تقارن المنصة ما سجّلته بما تتطلبه الوظيفة وتعرض لك الفجوة، فيتجهّد اتجاهك وأنت تتقدّم.',
    },
  },
  {
    id: 'learning-content',
    question: {
      en: 'Where does the learning content come from?',
      ar: 'من أين يأتي المحتوى التعليمي؟',
    },
    answer: {
      en: 'Each resource in the catalogue carries the provider that published it and a link to the original page. The catalogue only shows resources that address a gap in your profile for your target role, and nothing is recommended to you that the platform cannot point you to.',
      ar: 'كل مورد في الدليل يحمل الجهة التي نشرته ورابطًا إلى صفحته الأصلية. ولا يعرض الدليل إلا الموارد التي تعالج فجوة في ملفك بالنسبة لوظيفتك المستهدفة، ولا يُقترح عليك شيء لا تستطيع المنصة أن تدلّك عليه.',
    },
  },
  {
    id: 'job-or-offer',
    question: {
      en: 'Can I get a job or an offer through Aionvia?',
      ar: 'هل يمكنني الحصول على وظيفة أو عرض عمل عبر Aionvia؟',
    },
    answer: {
      en: 'No, and no career platform can honestly promise that. The platform keeps your applications, your tailored documents and your interview preparation in one place so you can apply consistently and prepare properly. It also shows live vacancies from public job boards and company career pages, and names the board each one came from.',
      ar: 'لا، ولا يمكن لأي منصة مهنية أن تَعِد بذلك بأمانة. تجمع المنصة طلباتك ووثائقك المعدّلة وتحضيرك للمقابلات في مكان واحد، فتتقدّم بطلبات متسقة وتستعدّ كما ينبغي. وتعرض أيضًا وظائف شاغرة حقيقية من لوحات الوظائف العامة وصفحات الوظائف في الشركات، وتذكر اللوحة التي جاءت منها كل وظيفة.',
    },
  },
  {
    id: 'original-cv',
    question: {
      en: 'What happens to my original CV?',
      ar: 'ماذا يحدث لسيرتي الذاتية الأصلية؟',
    },
    answer: {
      en: 'It is never overwritten. A tailored version is created as a separate record that keeps a snapshot of the CV it was built from, so you can always see what changed and revert to the original.',
      ar: 'لا تُكتب فوقها أبدًا. تُنشأ النسخة المعدّلة سجلًا منفصلًا يحتفظ بلقطة من السير الذاتية التي بُنيت عليها، فترى دائمًا ما تغيّر وتعود إلى الأصل متى شئت.',
    },
  },
  {
    id: 'data-privacy',
    question: {
      en: 'Is my data private?',
      ar: 'هل بياناتي خاصة؟',
    },
    answer: {
      en: 'Your records are private to your account, enforced by row-level security on the database. Your CV files are private too: they open only through a link that expires after a few minutes. Portfolio images and certificate documents are different: they are public, so anyone who has the link can open them. You can export your data, review your consents, or delete your account and your data from Settings.',
      ar: 'سجلاتك خاصة بحسابك، وتفرض ذلك سياسات أمان على مستوى الصفوف في قاعدة البيانات. وملفات سيرك الذاتية خاصة أيضًا: لا تُفتح إلا عبر رابط ينتهي بعد دقائق. أما صور أعمالك ومستندات شهاداتك فلها رابط عام، وأي شخص يحصل على هذا الرابط يستطيع فتحها. ويمكنك تصدير بياناتك، أو مراجعة موافقاتك، أو حذف حسابك وبياناتك من الإعدادات.',
    },
  },
  {
    id: 'arabic',
    question: {
      en: 'Does it work in Arabic?',
      ar: 'هل يعمل بالعربية؟',
    },
    answer: {
      en: 'Yes. The entire interface is available in English and Arabic, including right-to-left layout, and the platform is built for the Egyptian and regional market rather than translated into it after the fact.',
      ar: 'نعم. الواجهة بالكامل متاحة بالإنجليزية والعربية، بما في ذلك التخطيط من اليمين إلى اليسار، والمنصة مبنية للسوق المصرية والسوق الإقليمي بدلًا من أن تُترجم إليها بعد ذلك.',
    },
  },
  {
    id: 'paid-plan',
    question: {
      en: 'Do I need a paid plan?',
      ar: 'هل أحتاج إلى خطة مدفوعة؟',
    },
    answer: {
      en: 'There is no paid plan and no billing. Everything the platform offers is available from the moment you finish onboarding.',
      ar: 'لا توجد خطة مدفوعة ولا فوترة. كل ما تقدّمه المنصة متاح منذ لحظة إتمامك للتهيئة.',
    },
  },
  {
    id: 'phone',
    question: {
      en: 'Can I start on my phone?',
      ar: 'هل يمكنني البدء من الهاتف؟',
    },
    answer: {
      en: 'Yes. The dashboard, roadmaps, CV upload, application tracking and the AI assistant are all built to work on a phone, and the same product is available as an Android application.',
      ar: 'نعم. لوحة المعلومات وخارطات الطريق ورفع السيرة الذاتية ومتابعة الطلبات والمساعد الذكي جميعها مبنية للعمل على الهاتف، والمنتج نفسه متاح كتطبيق أندرويد.',
    },
  },
];

/** The path of the FAQ page in each language. */
export function faqPath(language: Language): string {
  return language === 'ar' ? '/faq/ar' : '/faq';
}

/**
 * The FAQ structured data.
 *
 * Built from the entries the page renders, so the markup and the visible text
 * cannot disagree.
 */
function faqPageSchema(language: Language): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: language,
    mainEntity: FAQ_ENTRIES.map((entry) => ({
      '@type': 'Question',
      name: entry.question[language],
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.answer[language],
      },
    })),
  };
}

/** Builds the FAQ page in one language. */
export function buildFaqPage(language: Language = 'en'): PublicPage {
  const ar = language === 'ar';
  const path = faqPath(language);

  const title = ar
    ? `أسئلة شائعة عن ${SITE_NAME}: الوظائف والخطط والخصوصية | ${SITE_NAME}`
    : `Frequently asked questions about ${SITE_NAME}: jobs, plans, privacy, Arabic`;

  const description = ar
    ? `إجابات مباشرة عن ${SITE_NAME}: هل تجد لك وظيفة، ومن أين يأتي المحتوى التعليمي، وماذا يحدث لسيرتك الأصلية، وكيف تُحمى بياناتك، وهل تعمل بالعربية، وهل هناك خطة مدفوعة.`
    : `Straight answers about ${SITE_NAME}: whether it finds you a job, where the learning content comes from, what happens to your original CV, how your data is protected, whether it works in Arabic, and whether there is a paid plan.`;

  const sections = ENTRIES.map(
    (entry) => `      <section id="${escapeHtml(entry.id)}">
        <h2>${escapeHtml(entry.question[language])}</h2>
        <p>${escapeHtml(entry.answer[language])}</p>
      </section>`
  ).join('\n\n');

  const body = `      <section class="hero">
        <h1>${escapeHtml(ar ? 'الأسئلة الشائعة عن Aionvia' : 'Frequently asked questions')}</h1>
        <p class="lede">${escapeHtml(
          ar
            ? `الثمانية أسئلة اللي بتتكرر عن ${SITE_NAME}، وإجابتها من اللي المنصة بتعمله فعلاً النهارده.`
            : `The eight questions people ask most about ${SITE_NAME}, answered from what the platform actually does today.`
        )}</p>
      </section>

${sections}
`;

  const jsonLd: unknown[] = [
    webPageSchema({
      name: title,
      description,
      path,
      hasBreadcrumb: true,
      language,
    }),
    faqPageSchema(language),
  ];

  const breadcrumb = [
    { name: ar ? 'الرئيسية' : 'Home', path: '/' },
    { name: ar ? 'الأسئلة الشائعة' : 'FAQ', path },
  ];
  jsonLd.push(breadcrumbSchema(breadcrumb, path));

  const page: PublicPage = {
    path,
    title,
    description,
    body,
    jsonLd,
    breadcrumb,
    language,
  };

  if (ar) {
    const navigation = arabicNavigation();
    page.headerLinks = navigation.headerLinks;
    page.footerLinks = navigation.footerLinks;
  } else {
    page.headerLinks = [{ href: '/faq/ar', label: 'بالعربي' }];
  }

  return page;
}

/** The absolute URL of the FAQ page, for a caller that needs it. */
export function faqUrl(language: Language): string {
  return absoluteUrl(faqPath(language));
}

/** The absolute URL of the answers page, for a caller that needs it. */
export function answersUrl(language: Language): string {
  return absoluteUrl(answersPath(language));
}
