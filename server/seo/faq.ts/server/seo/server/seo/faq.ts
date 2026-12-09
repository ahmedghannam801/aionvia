/**
 * The FAQ page.
 *
 * The landing page carries the same questions, but it draws them in the
 * browser: a crawler that does not run JavaScript never sees a word of them,
 * so an assistant asked about Aionvia has nothing to quote. This page is the
 * server-rendered copy of the same eight answers, in both languages, with the
 * same FAQ structured data the answers page emits.
 *
 * The wording is deliberately the landing page's wording. A question that is
 * answered one way on the home page and another way here would be two
 * promises, and the honest version is one.
 */

import { SITE_NAME, absoluteUrl } from './config.ts';
import { escapeHtml, type PublicPage } from './html.ts';
import { breadcrumbSchema, webPageSchema } from './jsonld.ts';
import { arabicNavigation } from './answers.ts';

type Language = 'en' | 'ar';

/** One question, and the answer the product actually gives today. */
interface FaqEntry {
  /** The stable anchor of the section. */
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

const ENTRIES: FaqEntry[] = [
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
      en: 'Your records are private to your account, enforced by row-level security on the database. Your uploaded documents live in a private storage bucket. You can export your data, review your consents, or delete your account and your data from Settings.',
      ar: 'سجلاتك خاصة بحسابك، وتفرض ذلك سياسات أمان على مستوى الصفوف في قاعدة البيانات. وتوجد مستنداتك المرفوعة في حاوية تخزين خاصة. ويمكنك تصدير بياناتك، أو مراجعة موافقاتك، أو حذف حسابك وبياناتك من الإعدادات.',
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
    faqSchema(language),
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
