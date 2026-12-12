/**
 * The public pages, rendered on the server.
 *
 * The application itself is a hash-routed single-page application, which means
 * a crawler that requests `/#/learning` receives the same document as the home
 * page: the fragment is never sent to the server. Search engines cannot index
 * those URLs, and a hash URL cannot carry its own canonical link.
 *
 * These pages solve that without touching the application's routing. They are
 * ordinary server-rendered documents, served from clean paths, built from the
 * data the platform already owns:
 *
 *   - the career catalogue in `shared/careerRoles.ts`;
 *   - the learning catalogue in the `courses` table;
 *   - the volunteering catalogue in the `volunteer_opportunities` table.
 *
 * Nothing here is invented. Every page describes content that exists in the
 * catalogue, and every structured-data block describes the page that renders
 * it.
 *
 * The private side of the product is untouched: it stays behind the hash
 * routes, behind authentication, and out of the sitemap.
 */

import { CAREER_DOMAINS, getCareerDomain } from '../../shared/careerDomains.ts';
import {
  BUSINESS_CONTACT,
  BUSINESS_EMAIL,
  businessLocation,
} from '../../shared/contact.ts';
import { hasApprovedTerms, TERMS_DOCUMENT } from '../../shared/legal.ts';
import { CAREER_ROLES } from '../../shared/careerRoles.ts';
import type { TargetRole } from '../../shared/careerTypes.ts';
import {
  buildCatalogueView,
  catalogueHref,
  readSearchParams,
  type CatalogueEntry,
  type CatalogueView,
  type FacetGroup,
} from '../../shared/catalogueSearch.ts';
import {
  ARABIC_CAREER_LABELS,
  arabicCatalogueLabels,
  arabicCount,
  renderCatalogueBrowser,
} from './cataloguePage.ts';
import { getSupabaseServer } from '../db/supabase.ts';
import { SITE_NAME, clampDescription, slugify } from './config.ts';
import {
  buildBusinessInformationPage,
  buildContactPage as buildContactDocument,
  buildRefundPolicyPage,
} from './businessInfo.ts';
import { buildAnswersPage, buildFaqPage } from './answers.ts';
import { escapeHtml, renderPublicPage, type PublicPage } from './html.ts';
import { arabicNavigation } from './answers.ts';
import { translate } from '../../src/translations/sourceStrings.ts';

/** The two languages the public pages are published in. */
type Language = 'en' | 'ar';
import {
  breadcrumbSchema,
  courseSchema,
  itemListSchema,
  organizationSchema,
  volunteerOpportunitySchema,
  webPageSchema,
  websiteSchema,
  type BreadcrumbEntry,
} from './jsonld.ts';

/* -------------------------------------------------------------------------- */
/* Public URL vocabulary                                                       */
/* -------------------------------------------------------------------------- */

/** The site-relative path of a career role page. */
/** A role id turned back into a readable name. */
export function humaniseRoleName(id: string): string {
  return id
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function rolePath(role: Pick<TargetRole, 'id'>): string {
  return `/careers/${role.id}`;
}

/**
 * The Arabic address of a role page.
 *
 * The suffix, not a /ar prefix, because every bilingual page on the site
 * already uses it (/privacy/ar, /refund-policy/ar and the rest) and a site
 * with two URL conventions is worse than either one.
 */
export function rolePathAr(role: Pick<TargetRole, 'id'>): string {
  return `/careers/${role.id}/ar`;
}

/** The site-relative path of a learning resource page. */
export function coursePath(courseId: string): string {
  return `/learning/course/${courseId}`;
}

/** The site-relative path of a learning category page. */
export function learningCategoryPath(category: string): string {
  return `/learning/category/${slugify(category)}`;
}

/** The site-relative path of an opportunity page. */
export function opportunityPath(id: string): string {
  return `/opportunities/${id}`;
}

/** The static public pages that carry no catalogue data. */
export const STATIC_PUBLIC_PATHS = ['/about', '/privacy'] as const;

/* -------------------------------------------------------------------------- */
/* Catalogue access                                                           */
/* -------------------------------------------------------------------------- */

/** A learning resource, reduced to the facts a public page may publish. */
export interface PublicCourse {
  id: string;
  title: string;
  provider: string;
  providerUrl: string | null;
  category: string;
  level: string;
  durationHours: number | null;
  language: string;
  url: string;
  availability: string;
  availabilityNote: string | null;
  format: string;
  description: string | null;
  skills: string[];
  /** When the record was added to the catalogue. */
  createdAt?: string | null;
  updatedAt: string | null;
}

/** A volunteering opportunity, reduced to the facts a public page may publish. */
export interface PublicOpportunity {
  id: string;
  title: string;
  organization: string;
  description: string | null;
  category: string;
  location: string | null;
  isRemote: boolean;
  commitment: string | null;
  skillsGained: string[];
  applicationUrl: string | null;
  country: string | null;
  deadline: string | null;
  verificationStatus: string | null;
  updatedAt: string | null;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const courseCache: { entry: CacheEntry<PublicCourse[]> | null } = { entry: null };
// The catalogue is read in two scopes: the activities half, which the public
// index publishes, and the whole catalogue, which a record's own page is
// looked up in.
const opportunityCache: {
  activities: { entry: CacheEntry<PublicOpportunity[]> | null };
  all: { entry: CacheEntry<PublicOpportunity[]> | null };
} = {
  activities: { entry: null },
  all: { entry: null },
};

/**
 * Reads the learning catalogue.
 *
 * A failure here must not take the public site down: the catalogue pages fall
 * back to an empty list and the rest of the site keeps working.
 */
/**
 * Newest record first.
 *
 * The index lists the catalogue as it stands, newest addition first. The order
 * is applied here rather than left to the database so a page built from a
 * cached list and one built from a fresh read show the same order.
 */
export function sortCoursesNewestFirst(courses: PublicCourse[]): PublicCourse[] {
  return [...courses].sort((a, b) => {
    const left = a.createdAt ?? a.updatedAt ?? '';
    const right = b.createdAt ?? b.updatedAt ?? '';
    if (left === right) return a.title.localeCompare(b.title);
    return left < right ? 1 : -1;
  });
}

export async function loadCourses(): Promise<PublicCourse[]> {
  const now = Date.now();
  if (courseCache.entry && courseCache.entry.expiresAt > now) {
    return courseCache.entry.value;
  }

  try {
    const supabase = getSupabaseServer();
    const [coursesResult, skillRowsResult] = await Promise.all([
      supabase
        .from('courses')
        .select(
          'id, title, provider, provider_url, category, level, duration_hours, language, url, availability, availability_note, format, description, created_at, updated_at'
        )
        // Newest first. The list used to come back in title order, so the
        // "recently catalogued" index opened on "1.8: Obstetrics" and "10
        // Usability Heuristics": alphabetical order dressed up as recency.
        .order('created_at', { ascending: false }),
      supabase.from('course_skills').select('course_id, skill_name, importance'),
    ]);

    if (coursesResult.error) throw coursesResult.error;

    const skillsByCourse = new Map<string, string[]>();
    for (const row of (skillRowsResult.data ?? []) as Array<{
      course_id: string;
      skill_name: string;
      importance: string | null;
    }>) {
      const list = skillsByCourse.get(row.course_id) ?? [];
      if (list.length < 6) list.push(row.skill_name);
      skillsByCourse.set(row.course_id, list);
    }

    const courses = ((coursesResult.data ?? []) as Array<Record<string, unknown>>).map(
      (row): PublicCourse => ({
        id: String(row.id),
        title: String(row.title ?? ''),
        provider: String(row.provider ?? ''),
        providerUrl: (row.provider_url as string | null) ?? null,
        category: String(row.category ?? ''),
        level: String(row.level ?? ''),
        durationHours:
          typeof row.duration_hours === 'number' ? row.duration_hours : null,
        language: String(row.language ?? 'English'),
        url: String(row.url ?? ''),
        availability: String(row.availability ?? ''),
        availabilityNote: (row.availability_note as string | null) ?? null,
        format: String(row.format ?? 'course'),
        description: (row.description as string | null) ?? null,
        skills: skillsByCourse.get(String(row.id)) ?? [],
        createdAt: (row.created_at as string | null) ?? null,
        updatedAt: (row.updated_at as string | null) ?? null,
      })
    );

    const ordered = sortCoursesNewestFirst(courses);
    courseCache.entry = { value: ordered, expiresAt: now + CACHE_TTL_MS };
    return ordered;
  } catch (error) {
    console.error('SEO: could not read the learning catalogue:', error);
    return courseCache.entry?.value ?? [];
  }
}

/**
 * Reads the volunteering catalogue.
 *
 * Only live rows are published: an expired or deactivated opportunity is not
 * an opportunity, and the public page must not advertise it.
 *
 * WHICH HALF OF THE ECOSYSTEM
 * The catalogue holds two kinds of record, and the public page is about one
 * of them. A volunteer programme, a training course, a competition and a
 * fellowship are things a candidate joins; an internship is a role somebody
 * is taken on to do, and it is offered with the vacancies on Live Jobs.
 * The page therefore publishes the activities pillar, chosen by the same
 * stored column the application filters on, so the public catalogue and the
 * product can never disagree about what belongs where.
 *
 * A record's own page is still reachable whichever pillar it belongs to: a
 * URL that a search engine has already indexed does not stop working because
 * the record moved to the other half of the catalogue.
 */
export async function loadOpportunities(
  scope: 'activities' | 'all' = 'activities'
): Promise<PublicOpportunity[]> {
  const now = Date.now();
  const cached = opportunityCache[scope];
  if (cached.entry && cached.entry.expiresAt > now) {
    return cached.entry.value;
  }

  try {
    const supabase = getSupabaseServer();
    let query = supabase
      .from('volunteer_opportunities')
      .select(
        'id, title, organization, description, category, location, is_remote, commitment, skills_gained, application_url, country, deadline, verification_status, updated_at'
      )
      .eq('is_active', true);
    if (scope === 'activities') query = query.eq('pillar', 'opportunities');
    const { data, error } = await query.order('is_featured', { ascending: false })
      .order('organization', { ascending: true });

    if (error) throw error;

    const opportunities = ((data ?? []) as Array<Record<string, unknown>>).map(
      (row): PublicOpportunity => ({
        id: String(row.id),
        title: String(row.title ?? ''),
        organization: String(row.organization ?? ''),
        description: (row.description as string | null) ?? null,
        category: String(row.category ?? ''),
        location: (row.location as string | null) ?? null,
        isRemote: row.is_remote === true,
        commitment: (row.commitment as string | null) ?? null,
        skillsGained: Array.isArray(row.skills_gained)
          ? (row.skills_gained as string[]).filter(Boolean)
          : [],
        applicationUrl: (row.application_url as string | null) ?? null,
        country: (row.country as string | null) ?? null,
        deadline: (row.deadline as string | null) ?? null,
        verificationStatus: (row.verification_status as string | null) ?? null,
        updatedAt: (row.updated_at as string | null) ?? null,
      })
    );

    opportunityCache[scope].entry = { value: opportunities, expiresAt: now + CACHE_TTL_MS };
    return opportunities;
  } catch (error) {
    console.error('SEO: could not read the volunteering catalogue:', error);
    return opportunityCache[scope].entry?.value ?? [];
  }
}

/* -------------------------------------------------------------------------- */
/* Search entries: the three catalogues as the matcher sees them              */
/* -------------------------------------------------------------------------- */

/** The order the level facet is offered in: easiest first. */
const LEVEL_ORDER = ['Beginner', 'Intermediate', 'Advanced'];

/** The order the cost facet is offered in: cheapest first. */
const COST_ORDER = ['free', 'free-with-limits', 'free-to-audit', 'paid'] as const;
type CourseCost = (typeof COST_ORDER)[number];

/** What each cost bucket is called on the page. */
const COST_LABELS: Record<CourseCost, string> = {
  free: 'Free',
  'free-with-limits': 'Free with limits',
  'free-to-audit': 'Free to audit',
  paid: 'Paid',
};

/**
 * Which cost bucket a course belongs to.
 *
 * The catalogue stores the exact arrangement the provider offers — free,
 * free to audit, free with a paid certificate — and a visitor thinks in three
 * or four words. The mapping is explicit so the chip on a card and the filter
 * can never disagree.
 */
export function courseCost(availability: string): CourseCost {
  switch (availability) {
    case 'free':
    case 'youtube_free':
      return 'free';
    case 'free_with_limitations':
      return 'free-with-limits';
    case 'audit':
    case 'free_course_paid_certificate':
      return 'free-to-audit';
    default:
      return 'paid';
  }
}

/** The salary bands the role catalogue is offered in, in USD per year. */
const SALARY_ORDER = ['under-60', '60-90', '90-120', '120-plus', 'not-stated'] as const;
const SALARY_LABELS: Record<(typeof SALARY_ORDER)[number], string> = {
  'under-60': 'Under $60k',
  '60-90': '$60k – $90k',
  '90-120': '$90k – $120k',
  '120-plus': '$120k+',
  'not-stated': 'Not stated',
};

/** The same bands in Arabic, for the Arabic catalogue page. */
const SALARY_LABELS_AR: Record<(typeof SALARY_ORDER)[number], string> = {
  'under-60': 'أقل من 60 ألف دولار',
  '60-90': '60 – 90 ألف دولار',
  '90-120': '90 – 120 ألف دولار',
  '120-plus': 'أكثر من 120 ألف دولار',
  'not-stated': 'غير محدّد',
};

/**
 * The salary band of a role, from the range the catalogue holds.
 *
 * The band is read from the lower end of the range, which is the number that
 * decides whether a role is in reach for someone starting out. A range the
 * catalogue describes rather than numbers is reported as not stated instead
 * of being forced into a band.
 */
export function salaryBand(range: string): (typeof SALARY_ORDER)[number] {
  if (!range || /varies|negotiable|depends/i.test(range)) return 'not-stated';
  const numbers = (range.match(/\d[\d,]*/g) ?? []).map((value) => Number(value.replace(/,/g, '')));
  if (numbers.length === 0) return 'not-stated';
  const lowest = Math.min(...numbers);
  if (lowest >= 120000) return '120-plus';
  if (lowest >= 90000) return '90-120';
  if (lowest >= 60000) return '60-90';
  return 'under-60';
}

/** The deadline buckets an opportunity is offered in. */
const DEADLINE_ORDER = ['week', 'month', 'later', 'rolling'] as const;
const DEADLINE_LABELS: Record<(typeof DEADLINE_ORDER)[number], string> = {
  week: 'Closing in 7 days',
  month: 'Closing in 30 days',
  later: 'Deadline later',
  rolling: 'Rolling (no deadline)',
};

/**
 * Which deadline buckets an opportunity belongs to.
 *
 * The buckets nest on purpose: something closing in three days is both
 * "closing in 7 days" and "closing in 30 days", so a visitor who chooses
 * either sees it. An opportunity with no deadline is rolling, not closed.
 */
export function deadlineBuckets(deadline: string | null, now: number): string[] {
  if (!deadline) return ['rolling'];
  const time = Date.parse(deadline);
  if (!Number.isFinite(time)) return ['rolling'];
  const days = Math.ceil((time - now) / 86_400_000);
  if (days < 0) return ['rolling'];
  if (days <= 7) return ['week', 'month'];
  if (days <= 30) return ['month'];
  return ['later'];
}

/** The distinct values of a list of optional strings, in a stable order. */
function distinctValues(values: Array<string | null | undefined>): string[] {
  return Array.from(new Set(values.filter((value): value is string => Boolean(value)))).sort(
    (a, b) => a.localeCompare(b)
  );
}

/** A learning resource as a search entry. */
/** The Arabic name of a learning category, where the catalogue's word is an adjective. */
const LEARNING_CATEGORY_AR: Record<string, string> = {
  Legal: 'القانون',
  People: 'الموارد البشرية',
};

/** A learning category's name in the page's language. */
function learningCategoryLabel(category: string, language: Language = 'en'): string {
  if (language !== 'ar') return category;
  return LEARNING_CATEGORY_AR[category] ?? translate(category, 'ar');
}

/**
 * A course as a search entry.
 *
 * The title is a name — the one a reader will search for and see on the
 * certificate — so it stays in Latin on the Arabic page, the same rule the
 * interface follows for tools and certifications. Everything around it, the
 * level, the category, the cost and the duration, reads in Arabic.
 */
function courseEntry(course: PublicCourse, language: Language = 'en'): CatalogueEntry {
  const cost = courseCost(course.availability);
  const ar = language === 'ar';
  const tr = (value: string) => (ar ? translate(value, 'ar') : value);
  const category = learningCategoryLabel(course.category, language);
  return {
    id: course.id,
    // A card leads to the record page in the page's own language.
    href: ar ? `${coursePath(course.id)}/ar` : coursePath(course.id),
    title: course.title,
    subtitle: [course.provider, tr(course.level), category].filter(Boolean).join(' · '),
    meta: course.durationHours
      ? ar
        ? arabicCount(course.durationHours, {
            one: 'ساعة واحدة',
            dual: 'ساعتان',
            plural: 'ساعات',
            accusative: 'ساعة',
          })
        : `${course.durationHours} hours`
      : undefined,
    chip: tr(COST_LABELS[cost]),
    fields: [
      { value: course.title, weight: 3 },
      { value: course.provider, weight: 2 },
      { value: course.category, weight: 2 },
      { value: category, weight: 2 },
      { value: course.skills.join(' '), weight: 2 },
      { value: course.description ?? '', weight: 1 },
      { value: course.level, weight: 1 },
      { value: course.language, weight: 1 },
      { value: course.format, weight: 1 },
    ],
    facets: {
      domain: course.category ? [course.category] : [],
      level: course.level ? [course.level] : [],
      cost: [cost],
      language: course.language ? [course.language] : [],
      provider: course.provider ? [course.provider] : [],
    },
  };
}

/** The Arabic names of the opportunity types the catalogue records. */
const OPPORTUNITY_TYPE_AR: Record<string, string> = {
  community: 'مجتمعي',
  humanitarian: 'إنساني',
  technology: 'تقني',
  education: 'تعليمي',
  career: 'مهني',
  'pro-bono': 'عمل تطوعي احترافي',
  environment: 'بيئي',
  training: 'تدريبي',
  entrepreneurship: 'ريادة أعمال',
  data: 'بيانات',
  scholarship: 'منحة دراسية',
  youth: 'شبابي',
  fellowship: 'زمالة',
  competition: 'مسابقة',
  academic: 'أكاديمي',
  career_development: 'تطوير مهني',
  webinar: 'ندوة عبر الإنترنت',
  certification: 'شهادة مهنية',
  healthcare: 'رعاية صحية',
  engineering: 'هندسة',
};

/** The Arabic names of the places the catalogue records. */
const OPPORTUNITY_PLACE_AR: Record<string, string> = {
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

/** A place, in the page's language. A place the map does not know keeps its name. */
function opportunityPlaceLabel(place: string, language: Language = 'en'): string {
  return language === 'ar' ? (OPPORTUNITY_PLACE_AR[place] ?? place) : place;
}

/** An opportunity type, in the page's language. */
function opportunityTypeLabel(type: string, language: Language = 'en'): string {
  if (language !== 'ar') return type;
  return OPPORTUNITY_TYPE_AR[type] ?? type;
}

/** The deadline buckets in Arabic. */
const DEADLINE_LABELS_AR: Record<(typeof DEADLINE_ORDER)[number], string> = {
  week: 'يُغلق خلال 7 أيام',
  month: 'يُغلق خلال 30 يومًا',
  later: 'الموعد النهائي لاحقًا',
  rolling: 'مفتوح دون موعد نهائي',
};


/**
 * What each programme's commitment says, in Arabic.
 *
 * These are sentences the catalogue writes per programme, so they are
 * translated as sentences rather than assembled from parts. Where a programme
 * genuinely varies its commitment, the Arabic says that it varies: flattening
 * "Varies per programme" into a number would invent a commitment the
 * programme does not make.
 */
const OPPORTUNITY_COMMITMENT_AR: Record<string, string> = {
  'Programme-based': 'مرتبط بالبرنامج',
  'Varies per programme': 'يختلف بحسب البرنامج',
  'Varies by programme': 'يختلف من برنامج لآخر',
  'Academic year': 'سنة دراسية',
  'Course-based': 'مرتبط بالدورة',
  'Varies per role': 'يختلف بحسب الدور',
  'Varies by role': 'يختلف بحسب الدور',
  'A few hours per week': 'بضع ساعات أسبوعيًا',
  'A few hours a week': 'بضع ساعات في الأسبوع',
  'Self-directed': 'بوتيرة تحددها بنفسك',
  'Varies per listing': 'يختلف بحسب الإعلان',
  'Varies per assignment': 'يختلف بحسب المهمة',
  'Varies by action': 'يختلف بحسب النشاط',
  'Varies by activity': 'يختلف بحسب النشاط',
  'Accelerator cycle': 'دورة حاضنة أعمال',
  'Competition cycle': 'دورة مسابقة',
  'Eight to sixteen weeks': 'من ثمانية إلى ستة عشر أسبوعًا',
  'One year, part time or full time': 'سنة واحدة، بدوام جزئي أو كامل',
  'One to two hours a week for a year': 'من ساعة إلى ساعتين أسبوعيًا لمدة سنة',
  'Two to ten hours a week for a defined project':
    'من ساعتين إلى عشر ساعات أسبوعيًا لمشروع محدد',
  'Project-based, usually 10-40 hours': 'مرتبط بمشروع، عادة من 10 إلى 40 ساعة',
  'Varies per project': 'يختلف بحسب المشروع',
  'A weekend per project': 'عطلة نهاية أسبوع لكل مشروع',
  'Membership / programme-based': 'عضوية أو مرتبط بالبرنامج',
  'Short-term and long-term placements': 'تكليفات قصيرة الأمد وطويلة الأمد',
  'A few hours a month': 'بضع ساعات شهريًا',
  'Varies per campaign': 'يختلف بحسب الحملة',
  'Weekend and week-long shifts': 'نوبات في عطلة نهاية الأسبوع وأخرى أسبوعية',
  'Two hours a week for six months': 'ساعتان أسبوعيًا لمدة ستة أشهر',
  '76 hours': '76 ساعة',
  '96 hours': '96 ساعة',
  '144 hours': '144 ساعة',
  '228 hours': '228 ساعة',
  'Varies per contribution': 'يختلف بحسب المساهمة',
  'A few hours a week to seasonal': 'من بضع ساعات أسبوعيًا إلى عمل موسمي',
  'Two years': 'سنتان',
  'Two years for fellows': 'سنتان لزملاء الزمالة',
  'Project-based': 'مرتبط بمشروع',
  'Ten to twenty hours over eight weeks': 'من عشر إلى عشرين ساعة على مدى ثمانية أسابيع',
  'Two to four hours a month': 'من ساعتين إلى أربع ساعات شهريًا',
  'Typically 6 to 12 months': 'عادة من 6 إلى 12 شهرًا',
  'From six weeks to twelve months': 'من ستة أسابيع إلى اثني عشر شهرًا',
  'From one week to several months': 'من أسبوع إلى عدة أشهر',
};

/** An opportunity as a search entry. */
function opportunityEntry(
  opportunity: PublicOpportunity,
  now: number,
  language: Language = 'en'
): CatalogueEntry {
  const ar = language === 'ar';
  const place = opportunity.location || opportunity.country || 'Worldwide';
  const type = opportunity.category || 'opportunity';
  return {
    id: opportunity.id,
    href: ar ? `${opportunityPath(opportunity.id)}/ar` : opportunityPath(opportunity.id),
    title: opportunity.title,
    // The commitment is a sentence the catalogue writes per programme, not a
    // word: the Arabic card carries the organisation and the place, and the
    // commitment waits on the opportunity's own page.
    subtitle: [opportunity.organization, opportunityPlaceLabel(place, language)]
      .filter(Boolean)
      .join(' · '),
    meta: ar ? undefined : opportunity.commitment ?? undefined,
    chip: opportunityTypeLabel(type, language),
    fields: [
      { value: opportunity.title, weight: 3 },
      { value: opportunity.organization, weight: 2 },
      { value: opportunity.category, weight: 2 },
      { value: opportunityTypeLabel(type, language), weight: 2 },
      { value: opportunityPlaceLabel(place, language), weight: 1 },
      { value: opportunity.skillsGained.join(' '), weight: 2 },
      { value: place, weight: 1 },
      { value: opportunity.country ?? '', weight: 1 },
      { value: opportunity.commitment ?? '', weight: 1 },
      { value: opportunity.description ?? '', weight: 1 },
    ],
    facets: {
      type: opportunity.category ? [opportunity.category] : [],
      location: [place],
      where: [opportunity.isRemote ? 'remote' : 'onsite'],
      deadline: deadlineBuckets(opportunity.deadline, now),
    },
  };
}

/** A career role as a search entry. */
function roleEntry(role: TargetRole, language: Language = 'en'): CatalogueEntry {
  const domain = getCareerDomain(role.domainId);
  // The Arabic card reads from the Arabic catalogue, and searches the Arabic
  // text as well as the English source, so a reader who types a role name in
  // Arabic finds it. The facet values stay the English keys the filters match.
  const tr = (value: string) => (language === 'ar' ? translate(value, 'ar') : value);
  return {
    id: role.id,
    href: language === 'ar' ? rolePathAr(role) : rolePath(role),
    title: tr(role.title),
    subtitle: [domain ? tr(domain.label) : undefined, tr(role.level)].filter(Boolean).join(' · '),
    meta: tr(role.salaryRange),
    chip: tr(role.level),
    fields: [
      { value: tr(role.title), weight: 3 },
      { value: role.title, weight: 3 },
      { value: role.aliases.join(' '), weight: 2 },
      { value: domain ? tr(domain.label) : '', weight: 2 },
      { value: domain?.label ?? '', weight: 1 },
      { value: role.requiredSkills.map((skill) => skill.name).join(' '), weight: 2 },
      { value: tr(role.overview), weight: 1 },
      { value: role.tools.join(' '), weight: 1 },
      { value: role.category, weight: 1 },
      { value: role.salaryRange, weight: 1 },
    ],
    facets: {
      domain: domain ? [domain.label] : [],
      level: [role.level],
      salary: [salaryBand(role.salaryRange)],
    },
  };
}

/** The facet groups of the learning catalogue. */
function learningFacetGroups(courses: PublicCourse[], language: Language = 'en'): FacetGroup[] {
  const ar = language === 'ar';
  const tr = (value: string) => (ar ? translate(value, 'ar') : value);
  return [
    {
      id: 'domain',
      label: ar ? 'المجال' : 'Domain',
      options: distinctValues(courses.map((course) => course.category)).map((value) => ({
        value,
        label: learningCategoryLabel(value, language),
      })),
    },
    {
      id: 'level',
      label: ar ? 'المستوى' : 'Level',
      options: LEVEL_ORDER.filter((level) => courses.some((course) => course.level === level)).map(
        (value) => ({ value, label: tr(value) })
      ),
    },
    {
      id: 'cost',
      label: ar ? 'التكلفة' : 'Cost',
      hint: ar ? 'تكلفة البدء في المصدر' : 'What the resource costs to start',
      options: COST_ORDER.filter((cost) =>
        courses.some((course) => courseCost(course.availability) === cost)
      ).map((value) => ({ value, label: tr(COST_LABELS[value]) })),
    },
    {
      id: 'language',
      label: ar ? 'اللغة' : 'Language',
      options: distinctValues(courses.map((course) => course.language)).map((value) => ({
        value,
        label: tr(value),
      })),
    },
    {
      // Provider names are names: they stay as they are in both languages.
      id: 'provider',
      label: ar ? 'المزوّد' : 'Provider',
      options: distinctValues(courses.map((course) => course.provider)).map((value) => ({
        value,
        label: value,
      })),
    },
  ];
}

/** The facet groups of the opportunities catalogue. */
function opportunityFacetGroups(
  opportunities: PublicOpportunity[],
  now: number,
  language: Language = 'en'
): FacetGroup[] {
  const ar = language === 'ar';
  const buckets = new Set(
    opportunities.flatMap((opportunity) => deadlineBuckets(opportunity.deadline, now))
  );
  return [
    {
      id: 'type',
      label: ar ? 'النوع' : 'Type',
      options: distinctValues(opportunities.map((opportunity) => opportunity.category)).map(
        (value) => ({ value, label: opportunityTypeLabel(value, language) })
      ),
    },
    {
      id: 'location',
      label: ar ? 'الموقع' : 'Location',
      options: distinctValues(
        opportunities.map(
          (opportunity) => opportunity.location || opportunity.country || 'Worldwide'
        )
      ).map((value) => ({ value, label: opportunityPlaceLabel(value, language) })),
    },
    {
      id: 'where',
      label: ar ? 'عن بُعد أو حضوري' : 'Remote or on site',
      options: [
        { value: 'remote', label: ar ? 'عن بُعد' : 'Remote' },
        { value: 'onsite', label: ar ? 'حضوري' : 'On site' },
      ].filter((option) =>
        opportunities.some((opportunity) =>
          option.value === 'remote' ? opportunity.isRemote : !opportunity.isRemote
        )
      ),
    },
    {
      id: 'deadline',
      label: ar ? 'الموعد النهائي' : 'Deadline',
      options: DEADLINE_ORDER.filter((bucket) => buckets.has(bucket)).map((value) => ({
        value,
        label: ar ? DEADLINE_LABELS_AR[value] : DEADLINE_LABELS[value],
      })),
    },
  ];
}

/** The facet groups of the career catalogue. */
function careerFacetGroups(roles: TargetRole[], language: Language = 'en'): FacetGroup[] {
  const ar = language === 'ar';
  const tr = (value: string) => (ar ? translate(value, 'ar') : value);
  const domains = distinctValues(roles.map((role) => getCareerDomain(role.domainId)?.label));
  return [
    {
      id: 'domain',
      label: ar ? 'المجال' : 'Domain',
      options: domains.map((value) => ({ value, label: tr(value) })),
    },
    {
      id: 'level',
      label: ar ? 'المستوى' : 'Seniority',
      options: distinctValues(roles.map((role) => role.level)).map((value) => ({
        value,
        label: tr(value),
      })),
    },
    {
      id: 'salary',
      label: ar ? 'نطاق الراتب' : 'Salary band',
      hint: ar
        ? 'بالدولار سنويًا، من النطاق المسجّل في الكتالوج'
        : 'USD per year, from the range the catalogue records',
      options: SALARY_ORDER.filter((band) =>
        roles.some((role) => salaryBand(role.salaryRange) === band)
      ).map((value) => ({
        value,
        label: ar ? SALARY_LABELS_AR[value] : SALARY_LABELS[value],
      })),
    },
  ];
}

/** The top facet values of a catalogue, as links, for the empty state. */
function topBrowseLinks(
  entries: CatalogueEntry[],
  group: FacetGroup,
  basePath: string,
  limit = 8
): { label: string; href: string }[] {
  const counts = new Map<string, number>();
  for (const entry of entries) {
    for (const value of entry.facets[group.id] ?? []) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([value]) => ({
      label: group.options.find((option) => option.value === value)?.label ?? value,
      href: catalogueHref(basePath, '', { [group.id]: [value] }, [group]),
    }));
}

/** Related searches offered when a query finds nothing. */
function relatedSearchLinks(
  basePath: string,
  searches: string[]
): { label: string; href: string }[] {
  return searches.map((search) => ({
    label: search,
    href: `${basePath}?q=${encodeURIComponent(search)}`,
  }));
}

/**
 * The metadata of a catalogue page, whole or narrowed.
 *
 * A narrowed page is not a new document for a search engine: it is the same
 * catalogue in a different view, so it keeps the canonical URL of the
 * catalogue and is kept out of the index while the links on it stay
 * followable. The whole catalogue — which is what the sitemap lists, and what
 * a crawler reaches from the header — is what gets indexed.
 */
function cataloguePageMeta(options: {
  path: string;
  title: string;
  description: string;
  view: CatalogueView;
  nounPlural: string;
  /** What the catalogue is called in a title, e.g. "career roles". */
  catalogue: string;
  /** How a narrowed view names itself, when the page is not in English. */
  narrowed?: {
    title: (focus: string, matched: number, total: number) => string;
    description: (focus: string, matched: number, total: number, facets: string) => string;
  };
}): Pick<PublicPage, 'title' | 'description' | 'noindex' | 'robots' | 'canonicalPath'> {
  if (!options.view.isFiltered) {
    return { title: options.title, description: options.description };
  }
  const focus = options.view.query
    ? `\u201c${options.view.query}\u201d`
    : options.view.active.map((filter) => filter.label).join(', ');
  const matched = options.view.matched;
  if (options.narrowed) {
    const facets = options.view.facets.map((facet) => facet.label).join('، ');
    return {
      title: options.narrowed.title(focus, matched, options.view.total),
      description: options.narrowed.description(focus, matched, options.view.total, facets),
      noindex: true,
      robots: 'noindex, follow',
      canonicalPath: options.path,
    };
  }
  return {
    title: `${focus} \u2014 ${matched} of ${options.view.total} ${options.catalogue} | ${SITE_NAME}`,
    description: `${matched} of ${options.view.total} ${options.nounPlural} in the ${SITE_NAME} catalogue match ${focus}. Search by keyword and narrow by ${options.view.facets
      .map((facet) => facet.label.toLowerCase())
      .join(', ')}.`,
    noindex: true,
    robots: 'noindex, follow',
    canonicalPath: options.path,
  };
}

/* -------------------------------------------------------------------------- */
/* Small HTML helpers                                                         */
/* -------------------------------------------------------------------------- */

/** A list of items, or nothing at all when the list is empty. */
function listOrEmpty(items: string[], emptyText = ''): string {
  if (items.length === 0) return emptyText ? `<p class="meta">${escapeHtml(emptyText)}</p>` : '';
  return `<ul class="clean">${items
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join('')}</ul>`;
}

/** A row of labelled tags. */
function tagRow(tags: string[]): string {
  if (tags.length === 0) return '';
  return `<div class="tags">${tags
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join('')}</div>`;
}

/** A link into the application. */
function appLink(href: string, label: string, secondary = false): string {
  return `<a class="button${secondary ? ' secondary' : ''}" href="${escapeHtml(href)}">${escapeHtml(
    label
  )}</a>`;
}

/* -------------------------------------------------------------------------- */
/* The pages                                                                  */
/* -------------------------------------------------------------------------- */

/** The about page. */
function buildAboutPage(language: Language = 'en'): PublicPage {
  const ar = language === 'ar';
  const path = ar ? '/about/ar' : '/about';
  const description = ar
    ? 'Aionvia نظام تشغيل مهني مدعوم بالذكاء الاصطناعي: الأهداف والمهارات وخارطات الطريق والسير الذاتية والتقديم على الوظائف والتدريب على المقابلات ومصادر التعلّم وفرص التطوّع في مساحة عمل واحدة بلغتين.'
    : 'Aionvia is an AI-powered career operating system: goals, skills, roadmaps, CVs, job applications, interview practice, learning resources and volunteering opportunities in one bilingual workspace.';

  const cards = ar
    ? [
        [
          'الأهداف وتهيئة المسار',
          'حدّد الوظيفة المستهدفة والمجال والمستوى الذي تسعى إليه، وتبقي المنصة كل خطوة لاحقة مرتبطة بهذا الاختيار.',
        ],
        [
          'المهارات وتحليل الفجوات',
          'سجّل ما تجيده الآن، وقارنه بما تطلبه الوظيفة، وأبصر الفجوة التي تستحق الإغلاق فعلًا.',
        ],
        [
          'خارطات الطريق',
          'خطة على مراحل من المهارات والمشاريع والمعالم تنقلك من حيث أنت إلى حيث تريد.',
        ],
        [
          'استوديو السيرة الذاتية',
          'ابنِ سيرتك وخصّصها وافحصها مقابل وصف وظيفة حقيقي، مع تحليل ATS وسجل إصدارات.',
        ],
        [
          'التقديم والمقابلات',
          'تابع كل تقديم في مراحله وتدرّب بخطة مقابلة منظمة للوظيفة التي تسعى إليها.',
        ],
        [
          'التعلّم والتطوّع',
          'دليل مختار من الدورات المطابقة لفجواتك، مع فرص تطوّع تغلقها عمليًا.',
        ],
      ]
    : [
        [
          'Goals and career setup',
          'Define the target role, the domain and the level you are aiming at, and the platform keeps every later step tied to that choice.',
        ],
        [
          'Skills and gap analysis',
          'Record what you can already do, compare it with what the role expects, and see the gap that is actually worth closing.',
        ],
        [
          'Roadmaps',
          'A phased plan of the skills, projects and milestones that take you from where you are to where you want to be.',
        ],
        [
          'CV studio',
          'Build, tailor and check a CV against a real job description, with ATS analysis and version history.',
        ],
        [
          'Applications and interviews',
          'Track every application through its stages and practise with a structured interview plan for the role you are chasing.',
        ],
        [
          'Learning and volunteering',
          'A curated catalogue of courses matched to your gaps, plus volunteering opportunities that close them in practice.',
        ],
      ];

  const body = `      <section class="hero">
        <p class="meta"><a href="${ar ? '/about' : '/about/ar'}" hreflang="${
          ar ? 'en' : 'ar'
        }" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a></p>
        <h1>${ar ? `عن ${escapeHtml(SITE_NAME)}` : `About ${escapeHtml(SITE_NAME)}`}</h1>
        <p class="lede">${escapeHtml(description)}</p>
      </section>

      <section>
        <h2>${ar ? 'ما تفعله المنصة' : 'What the platform does'}</h2>
        <p>${
          ar
            ? `تُتخذ معظم القرارات المهنية أشلاءً: هدف هنا، وسيرة ذاتية هناك، ودورة محفوظة في مكان آخر، وقائمة وظائف لا تصير خطة أبدًا. تجمع ${escapeHtml(
                SITE_NAME
              )} الرحلة كلها في مكان واحد وتبقيها مترابطة، فتستند كل خطوة إلى ما أنجزته فعلًا لا إلى نصيحة عامة.`
            : `Most career decisions are made in fragments: a goal in one place, a CV in another, a course bookmarked somewhere else, and a list of jobs that never becomes a plan. ${escapeHtml(
                SITE_NAME
              )} puts the whole journey in one place and keeps it connected, so each step is grounded in what you have already done rather than in generic advice.`
        }</p>
        <div class="grid">
${cards.map(([heading, text]) => `          <div class="card"><h3>${escapeHtml(heading)}</h3><p>${escapeHtml(text)}</p></div>`).join('\n')}
        </div>
      </section>

      <section>
        <h2>${
          ar
            ? 'مبنية للخطوة التالية، باللغة التي تفكّر بها'
            : 'Built for the next step, in the language you think in'
        }</h2>
        <p>${
          ar
            ? 'الواجهة بلغتين: العربية والإنجليزية، في اتجاهي القراءة، مع تخطيط من اليمين إلى اليسار معالَج كما ينبغي لا كفكرة لاحقة. ويعمل الإرشاد بالذكاء الاصطناعي باللغة التي تختارها، ويستند إلى سجلك أنت — الوظيفة التي تستهدفها، والمهارات التي تملكها، وخارطة الطريق التي تتبعها — لا إلى إجابة عامة لسؤال عام.'
            : 'The interface is bilingual: English and Arabic, in both reading directions, with right-to-left layout handled properly rather than as an afterthought. The AI guidance runs in the language you choose and is grounded in your own record — the role you are targeting, the skills you have, the roadmap you are following — rather than in a generic answer to a generic question.'
        }</p>
      </section>

      <section>
        <h2>${ar ? 'افتح الكتالوج' : 'Open the catalogue'}</h2>
        <p>${
          ar
            ? 'كتالوجات المسارات والتعلّم والتطوّع متاحة للجميع. تقرأها دون حساب، وتبني المنصة نفسها خطة حولها بعد أن تسجّل الدخول.'
            : 'The career, learning and volunteering catalogues are public. You can read them without an account, and the platform itself will build a plan around them once you sign in.'
        }</p>
        <div class="cta">
          ${appLink(ar ? '/careers/ar' : '/careers', ar ? 'تصفّح المسارات المهنية' : 'Browse career roles')}
          ${appLink(ar ? '/learning/ar' : '/learning', ar ? 'تصفّح مصادر التعلّم' : 'Browse learning resources')}
          ${appLink(
            ar ? '/opportunities/ar' : '/opportunities',
            ar ? 'تصفّح الفرص والأنشطة' : 'Browse opportunities & activities'
          )}
        </div>
      </section>`;

  const home = ar ? 'الرئيسية' : 'Home';
  const aboutLabel = ar ? 'عن المنصة' : 'About';

  return {
    path,
    ...(ar ? { language, ...arabicNavigation() } : {}),
    title: ar
      ? `عن ${SITE_NAME} — نظام تشغيل مسارك المهني`
      : `About ${SITE_NAME} — Your AI Career Operating System`,
    description,
    body,
    jsonLd: [
      organizationSchema(),
      webPageSchema({
        name: ar ? `عن ${SITE_NAME}` : `About ${SITE_NAME}`,
        description,
        path,
        hasBreadcrumb: true,
        language,
      }),
      breadcrumbSchema(
        [
          { name: home, path: '/' },
          { name: aboutLabel, path },
        ],
        path
      ),
    ],
    breadcrumb: [
      { name: home, path: '/' },
      { name: aboutLabel, path },
    ],
  };
}

/** The privacy page, in English or Arabic. */
function buildPrivacyPage(language: 'en' | 'ar' = 'en'): PublicPage {
  if (language === 'ar') return buildPrivacyPageArabic();
  const path = '/privacy';
  const description =
    'How Aionvia handles analytics: aggregated, cookie-free measurement of page views and product usage, with no CV text, no contact details and no private profile fields ever sent to Google Analytics.';

  const body = `      <section class="hero">
        <h1>Privacy and analytics</h1>
        <p class="lede">${escapeHtml(description)}</p>
      </section>

      <section>
        <h2>What is measured</h2>
        <p>The site uses Google Analytics 4 to understand how the product is used: which public pages are read, where visitors come from, what device they use, and which parts of the career journey people reach. All of it is aggregated.</p>
        <ul class="clean">
          <li>Page views, sessions and active users.</li>
          <li>The referring source of a visit — search, social, or a direct link.</li>
          <li>The country and device category of a visit.</li>
          <li>Product milestones such as registering, choosing a career, enrolling in a roadmap, starting or completing a learning item, starting a project, and viewing or clicking an opportunity.</li>
        </ul>
      </section>

      <section>
        <h2>What is never measured</h2>
        <p>The analytics integration is deliberately restricted. The following never leave the browser and are never sent as an analytics parameter:</p>
        <ul class="clean">
          <li>The contents of a CV, in any form.</li>
          <li>Private profile fields.</li>
          <li>Private projects, roadmaps and notifications.</li>
          <li>Email addresses, phone numbers or any other contact detail.</li>
          <li>Session tokens or credentials.</li>
          <li>User identifiers that would let a visit be tied back to an individual.</li>
        </ul>
      </section>

      <section>
        <h2>How the measurement is kept anonymous</h2>
        <ul class="clean">
          <li>IP anonymisation is on, so the last octet of a visitor's address is discarded before storage.</li>
          <li>Google's advertising and remarketing signals are turned off, so the data is used for measurement only.</li>
          <li>No advertising identifiers are read or stored.</li>
          <li>Events carry a name and a small, non-identifying set of values — a route, a category, a level. They never carry a name, an email or a document.</li>
        </ul>
      </section>

      <section>
        <h2>Your own records</h2>
        <p>Your career records, CVs, documents and notifications are private to your account and are protected by authentication. They are not part of any public page and are not included in the sitemap. An internal counter, if one is shown, counts visits only and stores no personal information.</p>
      </section>`;

  return {
    path,
    title: `Privacy and Analytics — ${SITE_NAME}`,
    description,
    body,
    jsonLd: [
      webPageSchema({ name: 'Privacy and Analytics', description, path, hasBreadcrumb: true }),
      breadcrumbSchema(
        [
          { name: 'Home', path: '/' },
          { name: 'Privacy', path },
        ],
        path
      ),
    ],
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Privacy', path: path },
    ],
  };
}

/**
 * The privacy page in Arabic.
 *
 * The same document, not a summary of it: a visitor reading in Arabic gets the
 * same list of what is measured, what is never measured, how the measurement
 * is kept anonymous, and who owns the records.
 */
function buildPrivacyPageArabic(): PublicPage {
  const path = '/privacy/ar';
  const description =
    'كيف تتعامل Aionvia مع التحليلات: قياس مجمَّع بلا ملفات تعريف ارتباط لزيارات الصفحات واستخدام المنصة، دون إرسال أي نص من السيرة الذاتية أو بيانات تواصل أو حقول ملف خاص إلى Google Analytics.';

  const body = `      <section class="hero">
        <h1>الخصوصية والتحليلات</h1>
        <p class="lede">${escapeHtml(description)}</p>
      </section>

      <section>
        <h2>ما الذي يُقاس</h2>
        <p>تستخدم المنصة Google Analytics 4 لفهم طريقة استخدام المنتج: أي الصفحات العامة تُقرأ، ومن أين يأتي الزائر، وما نوع جهازه، وأي مراحل من المسار المهني يصل إليها. وكل ذلك بصورة مجمَّعة.</p>
        <ul class="clean">
          <li>مشاهدات الصفحات، والجلسات، والمستخدمون النشطون.</li>
          <li>مصدر الزيارة: محرك بحث، أو شبكة اجتماعية، أو رابط مباشر.</li>
          <li>بلد الزيارة وفئة الجهاز.</li>
          <li>محطات في المنتج مثل التسجيل، واختيار مسار مهني، والانضمام إلى خارطة طريق، وبدء عنصر تعليمي أو إتمامه، وبدء مشروع، وعرض فرصة أو النقر عليها.</li>
        </ul>
      </section>

      <section>
        <h2>ما الذي لا يُقاس أبدًا</h2>
        <p>تكامل التحليلات مقيَّد بقصد. ما يلي لا يغادر المتصفح ولا يُرسل كمعامل تحليلات:</p>
        <ul class="clean">
          <li>محتوى السيرة الذاتية بأي صورة.</li>
          <li>حقول الملف الشخصي الخاصة.</li>
          <li>المشاريع وخرائط الطريق والإشعارات الخاصة.</li>
          <li>عناوين البريد الإلكتروني وأرقام الهاتف وأي بيانات تواصل أخرى.</li>
          <li>رموز الجلسة أو بيانات الدخول.</li>
          <li>أي معرّف مستخدم يربط الزيارة بشخص بعينه.</li>
        </ul>
      </section>

      <section>
        <h2>كيف يبقى القياس مجهولًا</h2>
        <ul class="clean">
          <li>إخفاء عنوان IP مُفعَّل، فيُحذف الجزء الأخير من عنوان الزائر قبل التخزين.</li>
          <li>إشارات الإعلانات وإعادة التسويق في Google مُعطَّلة، فالبيانات للقياس وحده.</li>
          <li>لا تُقرأ معرّفات إعلانية ولا تُخزَّن.</li>
          <li>يحمل الحدث اسمًا ومجموعة صغيرة من القيم غير المعرِّفة: مسار، أو فئة، أو مستوى. ولا يحمل اسمًا أو بريدًا أو مستندًا.</li>
        </ul>
      </section>

      <section>
        <h2>سجلاتك أنت</h2>
        <p>سجلاتك المهنية وسيرك الذاتية ومستنداتك وإشعاراتك خاصة بحسابك ومحمية بالمصادقة. وهي ليست جزءًا من أي صفحة عامة ولا تُدرج في خريطة الموقع. وأي عدّاد داخلي، إن ظهر، يحسب الزيارات فقط ولا يخزّن أي معلومة شخصية.</p>
      </section>`;

  return {
    path,
    title: `الخصوصية والتحليلات — ${SITE_NAME}`,
    description,
    body,
    language: 'ar',
    jsonLd: [
      webPageSchema({ name: 'الخصوصية والتحليلات', description, path, hasBreadcrumb: true }),
      breadcrumbSchema(
        [
          { name: 'الرئيسية', path: '/privacy/ar' },
          { name: 'الخصوصية', path },
        ],
        path
      ),
    ],
    breadcrumb: [
      { name: 'الرئيسية', path: '/privacy/ar' },
      { name: 'الخصوصية', path: path },
    ],
  };
}

/**
 * The Contact Us page.
 *
 * Kept as the stable public address the existing footer and landing links
 * use. The page itself is built in `businessInfo.ts`, which also exposes the
 * Arabic RTL version at `/contact/ar`.
 */
function buildContactPage(): PublicPage {
  return buildContactDocument('en');
}

/**
 * Terms page shell. It never substitutes generated copy for the legal document.
 * Until the operator adds and approves the actual text, the route is noindex and
 * reports 503 so signup cannot be mistaken for being legally ready.
 */
function buildTermsPage(): PublicPage {
  const path = '/terms';
  const available = hasApprovedTerms();
  const description = available
    ? 'The current approved Terms & Conditions for Aionvia: account use, acceptable use, AI-generated content, your documents, liability and contact details.'
    : 'Terms & Conditions are not published yet. Registration and protected platform use remain unavailable until approved legal content is supplied.';
  const content = available
    ? TERMS_DOCUMENT.sections
        .map((section) => `<section><h2>${escapeHtml(section.heading)}</h2><p>${escapeHtml(section.body).replace(/\r?\n/g, '<br>')}</p></section>`)
        .join('\n')
    : `<section class="hero"><h1>Terms &amp; Conditions</h1><p class="lede">Terms &amp; Conditions have not been published. The operator must supply and approve the document before registration or protected platform use is enabled.</p><p lang="ar" dir="rtl">لم تُنشر الشروط والأحكام بعد. يجب على المشغّل توفير النص القانوني واعتماده قبل تفعيل التسجيل أو استخدام المنصة.</p></section>`;

  return {
    path,
    title: `Terms & Conditions | ${SITE_NAME}`,
    description,
    body: available
      ? `<section class="hero"><h1>Terms &amp; Conditions</h1></section>${content}
      <section>
        <h2>Contact information</h2>
        <p>${escapeHtml(BUSINESS_CONTACT.businessName)} is located in ${escapeHtml(
          businessLocation()
        )}. Questions, complaints and requests concerning these Terms are answered at ${escapeHtml(
          BUSINESS_CONTACT.email ?? BUSINESS_EMAIL
        )}.</p>
        <div class="cta">
          ${appLink('/business-information', 'Business Information', true)}
          ${appLink('/refund-policy', 'Refund Policy', true)}
        </div>
      </section>`
      : content,
    noindex: !available,
  };
}

/** The index of the career catalogue, in either language. */
function buildCareersIndexPage(params: URLSearchParams, language: Language = 'en'): PublicPage {
  const ar = language === 'ar';
  const tr = (value: string) => (ar ? translate(value, 'ar') : value);
  const path = ar ? '/careers/ar' : '/careers';
  const entries = CAREER_ROLES.map((role) => roleEntry(role, language));
  const groups = careerFacetGroups(CAREER_ROLES, language);
  const view = buildCatalogueView({ basePath: path, entries, groups, params });
  const browser = renderCatalogueBrowser(
    {
      basePath: path,
      labels: ar ? ARABIC_CAREER_LABELS : undefined,
      searchHeading: ar
        ? `ابحث في ${CAREER_ROLES.length} مسارًا مهنيًا`
        : `Search ${CAREER_ROLES.length} career roles`,
      inputLabel: ar ? 'أي وظيفة تبحث عنها؟' : 'Which role are you looking for?',
      placeholder: ar ? 'محلل بيانات، تسويق، تصميم' : 'data analyst, marketing, تصميم',
      hint: ar
        ? 'يبحث في أسماء الوظائف والأسماء البديلة والمجالات والمهارات والأدوات، بالعربية أو الإنجليزية.'
        : 'Searches role titles, alternative titles, domains, skills and tools, in English or Arabic.',
      noun: ar ? 'دور' : 'role',
      nounPlural: ar ? 'أدوار' : 'roles',
      groups,
      relatedSearches: relatedSearchLinks(
        path,
        ar
          ? ['محلل بيانات', 'تسويق', 'تمريض', 'محاسب', 'تصميم']
          : ['data analyst', 'marketing', 'nurse', 'accountant', 'designer']
      ),
      browseLinks: topBrowseLinks(entries, groups[0], path),
      allHeading: ar
        ? `كل المسارات المهنية (${CAREER_ROLES.length})`
        : `All ${CAREER_ROLES.length} career roles`,
      resultsAlwaysVisible: false,
    },
    view
  );

  const description = ar
    ? `استكشف ${CAREER_ROLES.length} مسارًا مهنيًا في ${CAREER_DOMAINS.length} مجالًا. كل مسار يعرض المسؤوليات والمهارات الأساسية والأدوات ومواضيع المقابلة ونطاق الراتب والمشاريع التي تجعله واقعًا.`
    : `Explore ${CAREER_ROLES.length} career roles across ${CAREER_DOMAINS.length} career domains. Each role lists the responsibilities, core skills, tools, interview topics, salary range and projects that make it real.`;

  const sections = view.isFiltered
    ? ''
    : CAREER_DOMAINS.map((domain) => {
        const roles = CAREER_ROLES.filter((role) => role.domainId === domain.slug);
        if (roles.length === 0) return '';
        const cards = roles
          .map(
            (role) =>
              `            <div class="card"><span class="chip">${escapeHtml(
                tr(role.level)
              )}</span><h3><a href="${escapeHtml(
                ar ? rolePathAr(role) : rolePath(role)
              )}">${escapeHtml(tr(role.title))}</a></h3><p>${escapeHtml(
                clampDescription(ar ? translate(role.overview, 'ar') : role.overview, 120)
              )}</p></div>`
          )
          .join('\n');
        const summary = `<p class="meta">${escapeHtml(tr(domain.summary))}</p>`;
        return `      <section>
        <h2>${escapeHtml(tr(domain.label))}</h2>
        ${summary}
        <div class="grid">
${cards}
        </div>
      </section>`;
      })
        .filter(Boolean)
        .join('\n');

  const body = `      <section class="hero">
        <p class="meta"><a href="${ar ? '/careers' : '/careers/ar'}" hreflang="${
          ar ? 'en' : 'ar'
        }" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a></p>
        <h1>${ar ? 'المسارات المهنية' : 'Career roles'}</h1>
        <p class="lede">${escapeHtml(description)}</p>
      </section>
${browser.html}
${sections}
      <section>
        <h2>${ar ? 'ابنِ خطتك بنفسك' : 'Build your own plan'}</h2>
        <p>${
          ar
            ? 'اختر وظيفة داخل المنصة فتصبح الهدف الذي تُبنى حوله خارطة الطريق وخطة التعلّم والسيرة الذاتية.'
            : 'Pick a role inside the platform and it becomes the target every roadmap, learning plan and CV is built around.'
        }</p>
        <div class="cta">${appLink('/#/dashboard', ar ? 'افتح Aionvia' : 'Open Aionvia')}</div>
      </section>`;

  const listed = view.isFiltered ? view.entries : entries;
  const items = listed.map((entry) => ({ name: entry.title, path: entry.href }));

  const title = ar
    ? `المسارات المهنية — ${CAREER_ROLES.length} مسارًا ومهارات وخارطة طريق | ${SITE_NAME}`
    : `Career Roles — ${CAREER_ROLES.length} Paths, Skills & Roadmaps | ${SITE_NAME}`;
  const home = ar ? 'الرئيسية' : 'Home';
  const careersLabel = ar ? 'المسارات المهنية' : 'Careers';

  return {
    path,
    language,
    // The shared header and footer are English; a localised page carries its
    // own, so the reader does not meet an English menu on an Arabic page.
    ...(ar ? arabicNavigation() : {}),
    ...cataloguePageMeta({
      path,
      title,
      description,
      view,
      nounPlural: ar ? 'مسارًا' : 'roles',
      catalogue: ar ? 'مسارًا مهنيًا' : 'career roles',
      narrowed: ar
        ? {
            title: (focus, matched, total) =>
              `${focus} — ${matched} من ${total} مسارًا | ${SITE_NAME}`,
            description: (focus, matched, total, facets) =>
              `${matched} من ${total} مسارًا في كتالوج ${SITE_NAME} تطابق ${focus}. ابحث بكلمة وضيِّق بـ${facets}.`,
          }
        : undefined,
    }),
    body,
    jsonLd: [
      webPageSchema({
        name: ar ? 'المسارات المهنية' : 'Career Roles',
        description,
        path,
        hasBreadcrumb: true,
        language,
      }),
      breadcrumbSchema(
        [
          { name: home, path: '/' },
          { name: careersLabel, path },
        ],
        path
      ),
      itemListSchema(ar ? 'المسارات المهنية' : 'Career roles', items),
    ],
    breadcrumb: [
      { name: home, path: '/' },
      { name: careersLabel, path },
    ],
  };
}


/** The page of one career role, in either language. */
function buildRolePage(role: TargetRole, language: Language = 'en'): PublicPage {
  const ar = language === 'ar';
  const path = ar ? rolePathAr(role) : rolePath(role);
  const domain = getCareerDomain(role.domainId);
  // The role content is in the Arabic catalogue, keyed by the English source,
  // so the Arabic page reads the same fields the application reads.
  const tr = (value: string) => (ar ? translate(value, 'ar') : value);
  const heading = {
    involves: ar ? 'ما تشمله الوظيفة' : 'What the role involves',
    coreSkills: ar ? 'المهارات الأساسية' : 'Core skills',
    preferredSkills: ar ? 'مهارات مفضّلة' : 'Preferred skills',
    tools: ar ? 'الأدوات' : 'Tools',
    experience: ar ? 'الخبرة المطلوبة' : 'Experience expected',
    projects: ar ? 'مشاريع تثبت جدارتك' : 'Projects that prove the role',
    evidence: ar ? 'أدلة تجمعها' : 'Evidence to collect',
    interview: ar ? 'ما تغطّيه المقابلة' : 'What the interview covers',
    progression: ar ? 'مسار التطور الوظيفي' : 'How the role progresses',
    certifications: ar ? 'شهادات ذات وزن' : 'Certifications that carry weight',
    related: ar ? 'وظائف ذات صلة' : 'Related roles',
    plan: ar ? 'حوّلها إلى خطة' : 'Turn this into a plan',
    planBody: ar
      ? `داخل ${SITE_NAME}، اختيار هذه الوظيفة يبني خارطة طريق للمهارات والمشاريع والمعالم التي تنقلك إليها.`
      : `Inside ${SITE_NAME}, choosing this role generates a roadmap of the skills, projects and milestones that move you towards it.`,
    planLink: ar ? 'خطّط لهذه الوظيفة' : 'Plan this career',
    home: ar ? 'الرئيسية' : 'Home',
    careers: ar ? 'الوظائف' : 'Careers',
    level: (level: string) => (ar ? `مستوى ${level}` : `${level} level`),
    skill: (name: string, min: number) =>
      ar ? `${name} (المستوى ${min}/5)` : `${name} (level ${min}/5)`,
  };
  const description = clampDescription(
    ar
      ? `دليل وظيفة ${translate(role.title, 'ar')}: المسؤوليات والمهارات الأساسية والأدوات ونطاق الراتب ومواضيع المقابلة والمشاريع التي تبني ملف أعمال قوي لهذه الوظيفة.`
      : `${role.title} career guide: responsibilities, core skills, tools, salary range, interview topics and the projects that make a strong portfolio for this role.`
  );

  // `relatedRoles` holds role ids, not titles. Matching on the title alone
  // never hit, so every related role printed its raw id — "data-scientist" as
  // a piece of text where a reader expects a role name and a link to it.
  const related = role.relatedRoles
    .map((name) => {
      const key = name.toLowerCase();
      const match = CAREER_ROLES.find(
        (candidate) =>
          candidate.id.toLowerCase() === key || candidate.title.toLowerCase() === key
      );
      if (match) {
        return `<li><a href="${escapeHtml(ar ? rolePathAr(match) : rolePath(match))}">${escapeHtml(tr(match.title))}</a></li>`;
      }
      // A role that has left the catalogue still reads as a name rather than
      // as an id.
      return `<li>${escapeHtml(tr(humaniseRoleName(name)))}</li>`;
    })
    .join('');

  const body = `      <section class="hero">
        <p class="meta"><a href="${escapeHtml(ar ? rolePath(role) : rolePathAr(role))}" hreflang="${ar ? 'en' : 'ar'}" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a></p>
        <h1>${escapeHtml(tr(role.title))}</h1>
        <p class="lede">${escapeHtml(tr(role.overview))}</p>
        <div class="tags">
          <span class="tag">${escapeHtml(tr(domain?.label ?? role.category))}</span>
          <span class="tag">${escapeHtml(heading.level(tr(role.level)))}</span>
          <span class="tag">${escapeHtml(tr(role.salaryRange))}</span>
        </div>
      </section>

      <section>
        <h2>${escapeHtml(heading.involves)}</h2>
        ${listOrEmpty(role.responsibilities.map(tr))}
      </section>

      <section>
        <h2>${escapeHtml(heading.coreSkills)}</h2>
        ${listOrEmpty(role.requiredSkills.map((skill) => heading.skill(skill.name, skill.minLevel)))}
      </section>

      ${
        role.preferredSkills.length > 0
          ? `<section>
        <h2>${escapeHtml(heading.preferredSkills)}</h2>
        ${listOrEmpty(role.preferredSkills.map((skill) => skill.name))}
      </section>`
          : ''
      }

      ${
        role.tools.length > 0
          ? `<section>
        <h2>${escapeHtml(heading.tools)}</h2>
        ${tagRow(role.tools)}
      </section>`
          : ''
      }

      <section>
        <h2>${escapeHtml(heading.experience)}</h2>
        <p>${escapeHtml(tr(role.experienceExpectation))}</p>
      </section>

      ${
        role.typicalProjects.length > 0
          ? `<section>
        <h2>${escapeHtml(heading.projects)}</h2>
        ${listOrEmpty(role.typicalProjects.map(tr))}
      </section>`
          : ''
      }

      ${
        role.evidenceSuggestions.length > 0
          ? `<section>
        <h2>${escapeHtml(heading.evidence)}</h2>
        ${listOrEmpty(role.evidenceSuggestions.map(tr))}
      </section>`
          : ''
      }

      ${
        role.interviewTopics.length > 0
          ? `<section>
        <h2>${escapeHtml(heading.interview)}</h2>
        ${listOrEmpty(role.interviewTopics.map(tr))}
      </section>`
          : ''
      }

      <section>
        <h2>${escapeHtml(heading.progression)}</h2>
        ${listOrEmpty(role.careerProgression.map(tr))}
      </section>

      ${
        role.certifications.length > 0
          ? `<section>
        <h2>${escapeHtml(heading.certifications)}</h2>
        ${listOrEmpty(role.certifications.map(tr))}
      </section>`
          : ''
      }

      ${
        related
          ? `<section>
        <h2>${escapeHtml(heading.related)}</h2>
        <ul class="clean">${related}</ul>
      </section>`
          : ''
      }

      <section>
        <h2>${escapeHtml(heading.plan)}</h2>
        <p>${escapeHtml(heading.planBody)}</p>
        <div class="cta">${appLink('/#/dashboard', heading.planLink)}</div>
      </section>`;

  return {
    path,
    language,
    // The shared header and footer are English; a localised page carries its
    // own, so the reader does not meet an English menu on an Arabic page.
    ...(ar ? arabicNavigation() : {}),
    title: ar
      ? `${tr(role.title)} | مسار مهني ومهارات وخارطة طريق | ${SITE_NAME}`
      : `${role.title} Career Path, Skills & Roadmap | ${SITE_NAME}`,
    description,
    body,
    jsonLd: [
      webPageSchema({
        name: tr(role.title),
        description,
        path,
        hasBreadcrumb: true,
        language,
      }),
      breadcrumbSchema(
        [
          { name: heading.home, path: '/' },
          { name: heading.careers, path: '/careers' },
          { name: tr(role.title), path },
        ],
        path
      ),
    ],
    breadcrumb: [
      { name: heading.home, path: '/' },
      { name: heading.careers, path: '/careers' },
      { name: tr(role.title), path: path },
    ],
  };
}

/** The index of the learning catalogue. */
function buildLearningIndexPage(
  courses: PublicCourse[],
  params: URLSearchParams,
  language: Language = 'en'
): PublicPage {
  const ar = language === 'ar';
  const path = ar ? '/learning/ar' : '/learning';
  const entries = courses.map((course) => courseEntry(course, language));
  const groups = learningFacetGroups(courses, language);
  const view = buildCatalogueView({ basePath: path, entries, groups, params });

  const categories = new Map<string, PublicCourse[]>();
  for (const course of courses) {
    const list = categories.get(course.category) ?? [];
    list.push(course);
    categories.set(course.category, list);
  }

  const description = ar
    ? `دليل مختار من ${courses.length} مصدر تعلّم مجاني ومدفوع في ${categories.size} مجالًا: دورات وقوائم فيديو وشروحات وتوثيق مرتبطة بمهارات عمل حقيقية.`
    : `A curated catalogue of ${courses.length} free and paid learning resources across ${categories.size} categories — courses, video playlists, tutorials and documentation matched to real career skills.`;

  // The Arabic category card narrows the Arabic index rather than sending the
  // reader to an English category page.
  const categoryLinks = Array.from(categories.entries())
    .sort((a, b) => b[1].length - a[1].length)
    .map(([category, list]) => {
      const href = ar
        ? `${path}?domain=${encodeURIComponent(category)}`
        : learningCategoryPath(category);
      const count = ar
        ? arabicCount(list.length, {
            one: 'مصدر واحد',
            dual: 'مصدران',
            plural: 'مصادر',
            accusative: 'مصدرًا',
          })
        : `${list.length} resource${list.length === 1 ? '' : 's'}`;
      return `            <div class="card"><h3><a href="${escapeHtml(
        href
      )}">${escapeHtml(learningCategoryLabel(category, language))}</a></h3><p class="meta">${escapeHtml(
        count
      )}</p></div>`;
    })
    .join('\n');

  const browser = renderCatalogueBrowser(
    {
      basePath: path,
      labels: ar
        ? {
            ...arabicCatalogueLabels({
                one: 'مصدر واحد',
                dual: 'مصدران',
                plural: 'مصادر',
                accusative: 'مصدرًا',
              }),
            updatingHeading: () => 'يجري تحديث مصادر التعلّم',
          }
        : undefined,
      searchHeading: ar
        ? `ابحث في ${courses.length} مصدر تعلّم`
        : `Search ${courses.length} learning resources`,
      inputLabel: ar ? 'ماذا تريد أن تتعلّم؟' : 'What do you want to learn?',
      placeholder: ar ? 'python, تصميم, محلل بيانات' : 'python, تصميم, data analyst',
      hint: ar
        ? 'يبحث في العناوين والمزوّدين والمهارات والأوصاف، بالعربية أو الإنجليزية. ويستوعب اختلافات الإملاء العربي.'
        : 'Searches titles, providers, skills and descriptions, in English or Arabic. Arabic spelling variants are handled.',
      noun: ar ? 'مصدر' : 'resource',
      nounPlural: ar ? 'مصادر' : 'resources',
      groups,
      relatedSearches: relatedSearchLinks(
        path,
        ar ? ['بايثون', 'تحليل بيانات', 'تصميم', 'تسويق', 'الأمن السيبراني'] : ['python', 'sql', 'data analysis', 'design', 'marketing']
      ),
      browseLinks: topBrowseLinks(entries, groups[0], path),
      allHeading: ar ? `كل مصادر التعلّم (${courses.length})` : `All ${courses.length} learning resources`,
      resultsAlwaysVisible: true,
    },
    view
  );

  const body = `      <section class="hero">
        <p class="meta"><a href="${ar ? '/learning' : '/learning/ar'}" hreflang="${
          ar ? 'en' : 'ar'
        }" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a></p>
        <h1>${ar ? 'مصادر التعلّم' : 'Learning resources'}</h1>
        <p class="lede">${escapeHtml(description)}</p>
      </section>
${browser.html}
${
  view.isFiltered
    ? ''
    : `      <section>
        <h2>${ar ? 'تصفّح حسب المجال' : 'Browse by category'}</h2>
        <div class="grid">
${categoryLinks}
        </div>
      </section>
`
}
      <section>
        <h2>${ar ? 'تعلّم مقابل فجوتك أنت' : 'Learn against your own gap'}</h2>
        <p>${
          ar
            ? 'ترتّب المنصة هذه المصادر مقابل المهارات التي يطلبها دورك المستهدف والفجوات في سجلك، فتكون الدورة التالية هي التي تنقلك فعلًا إلى الأمام.'
            : 'The platform ranks these resources against the skills your target role expects and the gaps in your record, so the next course is the one that actually moves you forward.'
        }</p>
        <div class="cta">${appLink('/#/learning', ar ? 'افتح مركز التعلّم' : 'Open the Learning Hub')}</div>
      </section>`;

  const items = entries.map((entry) => ({ name: entry.title, path: entry.href }));
  const home = ar ? 'الرئيسية' : 'Home';
  const learningLabel = ar ? 'التعلّم' : 'Learning';

  return {
    path,
    language,
    ...(ar ? arabicNavigation() : {}),
    ...cataloguePageMeta({
      path,
      title: ar
        ? `مصادر تعلّم ودورات مجانية — ${courses.length} مصدرًا مختارًا | ${SITE_NAME}`
        : `Free Learning Resources & Courses — ${courses.length} Curated | ${SITE_NAME}`,
      description,
      view,
      nounPlural: ar ? 'مصادر' : 'resources',
      catalogue: ar ? 'مصدرًا' : 'learning resources',
      narrowed: ar
        ? {
            title: (focus, matched, total) => `${focus} — ${matched} من ${total} مصدرًا | ${SITE_NAME}`,
            description: (focus, matched, total, facets) =>
              `${matched} من ${total} مصدر تعلّم في دليل ${SITE_NAME} تطابق ${focus}. ابحث بكلمة وضيِّق بـ${facets}.`,
          }
        : undefined,
    }),
    body,
    jsonLd: [
      webPageSchema({
        name: ar ? 'مصادر التعلّم' : 'Learning Resources',
        description,
        path,
        hasBreadcrumb: true,
        language,
      }),
      breadcrumbSchema(
        [
          { name: home, path: '/' },
          { name: learningLabel, path },
        ],
        path
      ),
      itemListSchema(ar ? 'مصادر التعلّم' : 'Learning resources', items),
    ],
    breadcrumb: [
      { name: home, path: '/' },
      { name: learningLabel, path },
    ],
  };
}


/** The page of one learning category. */
function buildLearningCategoryPage(
  category: string,
  courses: PublicCourse[],
  language: Language = 'en'
): PublicPage {
  const ar = language === 'ar';
  const base = learningCategoryPath(category);
  const path = ar ? `${base}/ar` : base;
  const categoryName = learningCategoryLabel(category, language);
  const learningCount = arabicCount(courses.length, {
    one: 'مصدر واحد',
    dual: 'مصدران',
    plural: 'مصادر',
    accusative: 'مصدرًا',
  });
  const description = ar
    ? `${learningCount} في ${categoryName} — دورات وقوائم فيديو وشروحات وتوثيق يمكنك البدء فيها اليوم.`
    : `${courses.length} ${category} learning resources — courses, video playlists, tutorials and documentation you can start with today.`;

  // The resource titles are names and stay in Latin; the level and the format
  // around them read in Arabic.
  const cards = courses
    .map(
      (course) => `            <div class="card"><h3><a href="${escapeHtml(
        ar ? `${coursePath(course.id)}/ar` : coursePath(course.id)
      )}">${escapeHtml(course.title)}</a></h3><p class="meta">${escapeHtml(course.provider)} · ${escapeHtml(
        ar ? translate(course.level, 'ar') : course.level
      )} · ${escapeHtml(
        ar
          ? COURSE_FORMAT_AR[course.format.replace(/_/g, ' ')] ?? ''
          : course.format.replace(/_/g, ' ')
      )}</p></div>`
    )
    .join('\n');

  const body = `      <section class="hero">
        <p class="meta"><a href="${ar ? base : `${base}/ar`}" hreflang="${
          ar ? 'en' : 'ar'
        }" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a></p>
        <h1>${ar ? `مصادر ${escapeHtml(categoryName)}` : `${escapeHtml(category)} learning resources`}</h1>
        <p class="lede">${escapeHtml(description)}</p>
      </section>

      <section>
        <div class="grid">
${cards}
        </div>
      </section>

      <section>
        <h2>${ar ? 'تعلّم مقابل فجوتك أنت' : 'Learn against your own gap'}</h2>
        <div class="cta">${appLink(
          '/#/learning',
          ar ? 'افتح مركز التعلّم' : 'Open the Learning Hub'
        )}</div>
      </section>`;

  const items = courses.map((course) => ({
    name: course.title,
    path: ar ? `${coursePath(course.id)}/ar` : coursePath(course.id),
  }));
  const home = ar ? 'الرئيسية' : 'Home';
  const learningLabel = ar ? 'التعلّم' : 'Learning';

  return {
    path,
    ...(ar ? { language, ...arabicNavigation() } : {}),
    title: ar
      ? `دورات وشروحات ${categoryName} — ${learningCount} | ${SITE_NAME}`
      : `${category} Courses & Tutorials — ${courses.length} Resources | ${SITE_NAME}`,
    description,
    body,
    jsonLd: [
      webPageSchema({
        name: ar ? `مصادر ${categoryName}` : `${category} learning resources`,
        description,
        path,
        hasBreadcrumb: true,
        language,
      }),
      breadcrumbSchema(
        [
          { name: home, path: '/' },
          { name: learningLabel, path: ar ? '/learning/ar' : '/learning' },
          { name: categoryName, path },
        ],
        path
      ),
      itemListSchema(ar ? `مصادر ${categoryName}` : `${category} learning resources`, items),
    ],
    breadcrumb: [
      { name: home, path: '/' },
      { name: learningLabel, path: ar ? '/learning/ar' : '/learning' },
      { name: categoryName, path },
    ],
  };
}

/** The page of one learning resource. */
/** The Arabic name of a resource's format, where the catalogue's word has one. */
const COURSE_FORMAT_AR: Record<string, string> = {
  course: 'دورة',
  tutorial: 'شرح',
  playlist: 'قائمة فيديو',
  video: 'فيديو',
  documentation: 'توثيق',
  'professional certificate': 'شهادة مهنية',
  'learning path': 'مسار تعلّم',
  book: 'كتاب',
  article: 'مقال',
  guide: 'دليل',
  interactive: 'تفاعلي',
};

function buildCoursePage(course: PublicCourse, language: Language = 'en'): PublicPage {
  const ar = language === 'ar';
  const path = ar ? `${coursePath(course.id)}/ar` : coursePath(course.id);
  const provider = course.provider || 'the provider';
  const format = course.format.replace(/_/g, ' ');
  const description = ar
    ? clampDescription(
        `${course.title} — مصدر ${translate(course.level, 'ar')} في ${learningCategoryLabel(
          course.category,
          'ar'
        )} من ${provider}.`
      )
    : clampDescription(
        `${course.title} — ${course.level} ${course.category} resource from ${provider}. ${
          course.description ?? ''
        }`
      );

  const formatLabel = COURSE_FORMAT_AR[format];
  const facts = ar
    ? [
        ['المزوّد', provider],
        ['المجال', learningCategoryLabel(course.category, 'ar')],
        ['المستوى', translate(course.level, 'ar')],
        ...(formatLabel ? [['الصيغة', formatLabel] as [string, string]] : []),
        ['اللغة', translate(course.language, 'ar')],
        ['الإتاحة', translate(COST_LABELS[courseCost(course.availability)], 'ar')],
        [
          'المدة',
          course.durationHours
            ? arabicCount(course.durationHours, {
                one: 'ساعة واحدة',
                dual: 'ساعتان',
                plural: 'ساعات',
                accusative: 'ساعة',
              })
            : 'بحسب وتيرتك',
        ],
      ]
    : [
        ['Provider', provider],
        ['Category', course.category],
        ['Level', course.level],
        ['Format', format],
        ['Language', course.language],
        ['Availability', course.availability.replace(/_/g, ' ')],
        ['Duration', course.durationHours ? `${course.durationHours} hours` : 'Self-paced'],
      ];

  // The provider's own description is English. On the Arabic page it is
  // quoted as the provider's words and marked as English, rather than passed
  // off as this page's Arabic.
  const quotedDescription =
    ar && course.description
      ? `<section>
        <h2>عن المصدر</h2>
        <p class="meta">بالكلمات التي يوردها المزوّد:</p>
        <div dir="ltr" lang="en"><p>${escapeHtml(course.description)}</p></div>
      </section>`
      : '';

  const body = `      <section class="hero">
        <p class="meta"><a href="${ar ? coursePath(course.id) : `${coursePath(course.id)}/ar`}" hreflang="${
          ar ? 'en' : 'ar'
        }" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a></p>
        <h1>${escapeHtml(course.title)}</h1>
        <p class="lede">${escapeHtml(
          ar
            ? `مصدر ${translate(course.level, 'ar')} في ${learningCategoryLabel(
                course.category,
                'ar'
              )} من ${provider}.`
            : course.description ?? `A ${course.category} resource from ${provider}.`
        )}</p>
        <div class="cta">
          <a class="button" href="${escapeHtml(course.url)}" rel="noopener nofollow" target="_blank">${
            ar ? 'افتح المصدر' : 'Open the resource'
          }</a>
          ${appLink('/#/learning', ar ? 'افتح مركز التعلّم' : 'Open the Learning Hub', true)}
        </div>
      </section>

      <section>
        <h2>${ar ? 'التفاصيل' : 'About this resource'}</h2>
        <ul class="clean">
${facts.map(([label, value]) => `          <li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`).join('\n')}
        </ul>
        ${
          !ar && course.availabilityNote
            ? `<p class="meta">${escapeHtml(course.availabilityNote)}</p>`
            : ''
        }
      </section>

      ${quotedDescription}

      ${
        course.skills.length > 0
          ? `<section>
        <h2>${ar ? 'المهارات التي يبنيها' : 'Skills it develops'}</h2>
        ${tagRow(course.skills)}
      </section>`
          : ''
      }

      <section>
        <h2>${ar ? 'كيف يندرج في خطتك' : 'How it fits your plan'}</h2>
        <p>${
          ar
            ? `داخل ${escapeHtml(
                SITE_NAME
              )}، تُرتَّب مصادر كهذا مقابل المهارات التي يطلبها دورك المستهدف والفجوات في سجلك، فتكون الدورة التي تُوجَّه إليها هي التي تغلق فجوة لديك فعلًا.`
            : `Inside ${escapeHtml(
                SITE_NAME
              )}, resources like this one are ranked against the skills your target role expects and the gaps in your record — so the course you are pointed at is the one that closes a gap you actually have.`
        }</p>
        <div class="cta">${appLink(
          '/#/learning',
          ar ? 'اطّلع على تعلّمك المقترح' : 'See your recommended learning'
        )}</div>
      </section>`;

  const home = ar ? 'الرئيسية' : 'Home';
  const learningLabel = ar ? 'التعلّم' : 'Learning';

  return {
    path,
    ...(ar ? { language, ...arabicNavigation() } : {}),
    title: ar
      ? `${course.title} — مصدر ${translate(course.level, 'ar')} في ${learningCategoryLabel(
          course.category,
          'ar'
        )} | ${SITE_NAME}`
      : `${course.title} — ${course.level} ${course.category} | ${SITE_NAME}`,
    description,
    body,
    jsonLd: [
      courseSchema({
        title: course.title,
        provider,
        url: course.url,
        description: course.description,
        level: course.level,
        language: course.language,
        durationHours: course.durationHours,
        format: course.format,
        skills: course.skills,
        path,
      }),
      webPageSchema({ name: course.title, description, path, hasBreadcrumb: true, language }),
      breadcrumbSchema(
        [
          { name: home, path: '/' },
          { name: learningLabel, path: ar ? '/learning/ar' : '/learning' },
          { name: course.title, path },
        ],
        path
      ),
    ],
    breadcrumb: [
      { name: home, path: '/' },
      { name: learningLabel, path: ar ? '/learning/ar' : '/learning' },
      { name: course.title, path },
    ],
  };
}

/** The index of the volunteering catalogue. */
function buildOpportunitiesIndexPage(
  opportunities: PublicOpportunity[],
  params: URLSearchParams,
  now: number,
  language: Language = 'en'
): PublicPage {
  const ar = language === 'ar';
  const path = ar ? '/opportunities/ar' : '/opportunities';
  const entries = opportunities.map((opportunity) => opportunityEntry(opportunity, now, language));
  const groups = opportunityFacetGroups(opportunities, now, language);
  const view = buildCatalogueView({ basePath: path, entries, groups, params });

  const description = ar
    ? `${opportunities.length} فرصة تطوّع وبرنامج تدريبي وزمالة ونشاط في مصر وحول العالم، مصفّاة إلى ما يمكنك التقدّم إليه فعلًا.`
    : `${opportunities.length} volunteering opportunities, training programmes, fellowships and activities in Egypt and worldwide — filtered to the ones you can actually act on.`;

  const browser = renderCatalogueBrowser(
    {
      basePath: path,
      labels: ar
        ? arabicCatalogueLabels({
            one: 'فرصة واحدة',
            dual: 'فرصتان',
            plural: 'فرص',
            accusative: 'فرصة',
          })
        : undefined,
      searchHeading: ar
        ? `ابحث في ${opportunities.length} فرصة`
        : `Search ${opportunities.length} opportunities`,
      inputLabel: ar ? 'أي نوع من الفرص تبحث عنه؟' : 'What kind of opportunity are you looking for?',
      placeholder: ar ? 'عن بُعد، القاهرة، تعليم' : 'remote, Cairo, education',
      hint: ar
        ? 'يبحث في العناوين والمؤسسات والقضايا والمهارات، بالعربية أو الإنجليزية. ويستوعب اختلافات الإملاء العربي.'
        : 'Searches titles, organisations, causes and skills, in English or Arabic. Arabic spelling variants are handled.',
      noun: ar ? 'فرصة' : 'opportunity',
      nounPlural: ar ? 'فرص' : 'opportunities',
      groups,
      relatedSearches: relatedSearchLinks(
        path,
        ar
          ? ['عن بُعد', 'مصر', 'تعليم', 'بيئي', 'صحة']
          : ['remote', 'Egypt', 'education', 'environment', 'health']
      ),
      browseLinks: topBrowseLinks(entries, groups[0], path),
      allHeading: ar
        ? `كل الفرص (${opportunities.length})`
        : `All ${opportunities.length} opportunities`,
      resultsAlwaysVisible: false,
    },
    view
  );

  const cards = view.isFiltered
    ? ''
    : opportunities
        .map(
          (opportunity) => `            <div class="card"><span class="chip">${escapeHtml(
            opportunityTypeLabel(opportunity.category || 'opportunity', language)
          )}</span><h3><a href="${escapeHtml(
            opportunityPath(opportunity.id)
          )}">${escapeHtml(opportunity.title)}</a></h3><p class="meta">${escapeHtml(
            opportunity.organization
          )} · ${escapeHtml(
            opportunityPlaceLabel(
              opportunity.location ?? (opportunity.isRemote ? 'Remote' : '—'),
              language
            )
          )}${ar ? '' : opportunity.commitment ? ` · ${escapeHtml(opportunity.commitment)}` : ''}</p></div>`
        )
        .join('\n');

  const body = `      <section class="hero">
        <p class="meta"><a href="${ar ? '/opportunities' : '/opportunities/ar'}" hreflang="${
          ar ? 'en' : 'ar'
        }" lang="${ar ? 'en' : 'ar'}">${ar ? 'English' : 'العربية'}</a></p>
        <h1>${ar ? 'الفرص والأنشطة' : 'Opportunities &amp; activities'}</h1>
        <p class="lede">${escapeHtml(description)}</p>
      </section>
${browser.html}
${
  view.isFiltered
    ? ''
    : `      <section>
        <div class="grid">
${cards}
        </div>
      </section>
`
}
      <section>
        <h2>${ar ? 'مطابقة لفجوتك أنت' : 'Matched to your gap'}</h2>
        <p>${
          ar
            ? `داخل ${escapeHtml(SITE_NAME)}، تُرتَّب الفرص مقابل فجوات مهاراتك ودورك المستهدف والمهارات التي تطلبها خارطة طريقك، مع بيان سبب كل مطابقة.`
            : `Inside ${escapeHtml(SITE_NAME)}, opportunities are ranked against your skill gaps, your target role and the skills your roadmap asks for — with the reason for each match shown.`
        }</p>
        <div class="cta">${appLink(
          '/#/volunteer',
          ar ? 'اطّلع على الفرص المطابقة لك' : 'See your matched opportunities'
        )}</div>
      </section>`;

  const items = (view.isFiltered ? view.entries : entries).map((entry) => ({
    name: entry.title,
    path: entry.href,
  }));
  const home = ar ? 'الرئيسية' : 'Home';
  const opportunitiesLabel = ar ? 'الفرص' : 'Opportunities';

  return {
    path,
    language,
    ...(ar ? arabicNavigation() : {}),
    ...cataloguePageMeta({
      path,
      title: ar
        ? `فرص تطوّع وتدريب — ${opportunities.length} فرصة | ${SITE_NAME}`
        : `Volunteer & Training Opportunities — ${opportunities.length} | ${SITE_NAME}`,
      description,
      view,
      nounPlural: ar ? 'فرص' : 'opportunities',
      catalogue: ar ? 'فرصة' : 'opportunities',
      narrowed: ar
        ? {
            title: (focus, matched, total) => `${focus} — ${matched} من ${total} فرصة | ${SITE_NAME}`,
            description: (focus, matched, total, facets) =>
              `${matched} من ${total} فرصة في دليل ${SITE_NAME} تطابق ${focus}. ابحث بكلمة وضيِّق بـ${facets}.`,
          }
        : undefined,
    }),
    body,
    jsonLd: [
      webPageSchema({
        name: ar ? 'الفرص والأنشطة' : 'Volunteer & Training Opportunities',
        description,
        path,
        hasBreadcrumb: true,
        language,
      }),
      breadcrumbSchema(
        [
          { name: home, path: '/' },
          { name: opportunitiesLabel, path },
        ],
        path
      ),
      itemListSchema(ar ? 'الفرص والأنشطة' : 'Opportunities & activities', items),
    ],
    breadcrumb: [
      { name: home, path: '/' },
      { name: opportunitiesLabel, path },
    ],
  };
}


/** The page of one volunteering opportunity. */
function buildOpportunityPage(
  opportunity: PublicOpportunity,
  language: Language = 'en'
): PublicPage {
  const ar = language === 'ar';
  const path = ar ? `${opportunityPath(opportunity.id)}/ar` : opportunityPath(opportunity.id);
  const place = opportunity.location ?? (opportunity.isRemote ? 'Remote' : '—');
  const type = opportunity.category || 'Volunteering';
  const description = ar
    ? clampDescription(
        `${opportunity.title} مع ${opportunity.organization}: ما يشمل البرنامج، وما تكسبه منه، وكيف تتقدّم إليه.`
      )
    : clampDescription(
        `${opportunity.title} with ${opportunity.organization}: what the programme involves, what you gain, and how to apply.`
      );

  const facts = ar
    ? [
        ['الجهة', opportunity.organization],
        ['الموقع', opportunityPlaceLabel(place, language)],
        ['النوع', opportunityTypeLabel(type, language)],
        // A commitment the map does not know is shown as the programme wrote
        // it, marked as English, rather than silently printed as Arabic copy.
        [
          'الالتزام',
          opportunity.commitment
            ? OPPORTUNITY_COMMITMENT_AR[opportunity.commitment]
              ? OPPORTUNITY_COMMITMENT_AR[opportunity.commitment]
              : `<span dir="ltr" lang="en">${escapeHtml(opportunity.commitment)}</span>`
            : '—',
        ],
        // A country the map does not know is left off rather than printed in
        // English on an Arabic page.
        ...(opportunity.country && OPPORTUNITY_PLACE_AR[opportunity.country]
          ? [['الدولة', OPPORTUNITY_PLACE_AR[opportunity.country]] as [string, string]]
          : []),
      ]
    : [
        ['Organisation', opportunity.organization],
        ['Location', place],
        ['Type', type],
        ['Commitment', opportunity.commitment ?? '—'],
        ['Country', opportunity.country ?? '—'],
      ];

  // The programme's own description is written by the organiser in English.
  // On the Arabic page it is quoted as the organiser's words, marked as
  // English, rather than passed off as the page's own Arabic.
  const quotedDescription =
    ar && opportunity.description
      ? `<section>
        <h2>عن البرنامج</h2>
        <p class="meta">بالكلمات التي يوردها المنظِّم:</p>
        <div dir="ltr" lang="en"><p>${escapeHtml(opportunity.description)}</p></div>
      </section>`
      : '';

  const body = `      <section class="hero">
        <p class="meta"><a href="${
          ar ? opportunityPath(opportunity.id) : `${opportunityPath(opportunity.id)}/ar`
        }" hreflang="${ar ? 'en' : 'ar'}" lang="${ar ? 'en' : 'ar'}">${
          ar ? 'English' : 'العربية'
        }</a></p>
        <h1>${escapeHtml(opportunity.title)}</h1>
        <p class="lede">${escapeHtml(
          ar
            ? `فرصة من ${opportunity.organization} في ${opportunityPlaceLabel(place, language)}.`
            : opportunity.description ?? `A volunteering opportunity with ${opportunity.organization}.`
        )}</p>
        <div class="cta">
          ${
            opportunity.applicationUrl
              ? `<a class="button" href="${escapeHtml(
                  opportunity.applicationUrl
                )}" rel="noopener nofollow" target="_blank">${
                  ar ? 'قدّم من خلال المنظِّم' : 'Apply to this opportunity'
                }</a>`
              : ''
          }
          ${appLink('/#/volunteer', ar ? 'افتح Aionvia' : 'Open Aionvia', true)}
        </div>
      </section>

      <section>
        <h2>${ar ? 'التفاصيل' : 'The details'}</h2>
        <ul class="clean">
${facts
  .map(([label, value]) =>
    // A fact that already carries its own markup (a quoted English line) is
    // written as it is; every other value is escaped here.
    value.startsWith('<span')
      ? `          <li><strong>${escapeHtml(label)}:</strong> ${value}</li>`
      : `          <li><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</li>`
  )
  .join('\n')}
        </ul>
      </section>

      ${quotedDescription}

      ${
        opportunity.skillsGained.length > 0
          ? `<section>
        <h2>${ar ? 'ما تكسبه' : 'What you gain'}</h2>
        ${tagRow(opportunity.skillsGained)}
      </section>`
          : ''
      }

      <section>
        <h2>${ar ? 'لماذا يستحق وقتك' : 'Why it is worth your time'}</h2>
        <p>${
          ar
            ? `التطوّع هو الجزء من خطة مسارك الذي ينتج أدلة: مشاريع تحكي عنها، ومهارات تثبتها، وأشخاص يوصون بك. داخل ${escapeHtml(
                SITE_NAME
              )}، تُسجَّل الفرصة التي تأخذها مقابل المهارات التي تغلقها، فتعود مباشرة إلى خارطة طريقك وسيرتك.`
            : `Volunteering is the part of a career plan that produces evidence: it gives you projects to describe, skills to evidence and people to reference. Inside ${escapeHtml(
                SITE_NAME
              )}, an opportunity you take is recorded against the skills it closes, so it feeds straight back into your roadmap and your CV.`
        }</p>
        <div class="cta">${appLink(
          '/#/volunteer',
          ar ? 'اعثر على الفرص التي تناسبك' : 'Find the opportunities that match you'
        )}</div>
      </section>`;

  const home = ar ? 'الرئيسية' : 'Home';
  const opportunitiesLabel = ar ? 'الفرص' : 'Opportunities';

  return {
    path,
    ...(ar ? { language, ...arabicNavigation() } : {}),
    title: ar
      ? `${opportunity.title} — ${opportunity.organization} | ${SITE_NAME}`
      : `${opportunity.title} — ${opportunity.organization} | ${SITE_NAME}`,
    description,
    body,
    jsonLd: [
      volunteerOpportunitySchema({
        title: opportunity.title,
        organization: opportunity.organization,
        description: opportunity.description,
        location: opportunity.location,
        isRemote: opportunity.isRemote,
        commitment: opportunity.commitment,
        skillsGained: opportunity.skillsGained,
        applicationUrl: opportunity.applicationUrl,
        path,
      }),
      webPageSchema({
        name: opportunity.title,
        description,
        path,
        hasBreadcrumb: true,
        language,
      }),
      breadcrumbSchema(
        [
          { name: home, path: '/' },
          { name: opportunitiesLabel, path: ar ? '/opportunities/ar' : '/opportunities' },
          { name: opportunity.title, path },
        ],
        path
      ),
    ],
    breadcrumb: [
      { name: home, path: '/' },
      { name: opportunitiesLabel, path: ar ? '/opportunities/ar' : '/opportunities' },
      { name: opportunity.title, path },
    ],
  };
}

/* -------------------------------------------------------------------------- */
/* Resolution                                                                  */
/* -------------------------------------------------------------------------- */

/** The outcome of resolving a request path against the public pages. */
/**
 * The pages that exist in both languages.
 *
 * Each pair is one document at two addresses. The head of both carries the
 * alternates, and `x-default` points at the English one, which is the version
 * a visitor with neither language asked for.
 *
 * The Terms are deliberately absent: the English document is the operator's
 * approved legal text, and an Arabic translation of a contract is a legal
 * document in its own right. It gets its pair when that text is supplied.
 */
const BILINGUAL_PAIRS: Array<[string, string]> = [
  ['/about', '/about/ar'],
  ['/careers', '/careers/ar'],
  ['/learning', '/learning/ar'],
  ['/opportunities', '/opportunities/ar'],
  ['/contact', '/contact/ar'],
  ['/business-information', '/business-information/ar'],
  ['/refund-policy', '/refund-policy/ar'],
  ['/answers', '/answers/ar'],
  ['/faq', '/faq/ar'],
  ['/privacy', '/privacy/ar'],
];

/**
 * The alternate links for a path, when it has a twin in the other language.
 *
 * The role pages are the one pair built from data rather than listed by hand,
 * so they are resolved from the catalogue before the fixed list is consulted.
 */
export function alternatesFor(path: string): Array<{ hreflang: string; path: string }> | undefined {
  const roleMatch = path.match(/^\/careers\/([^/]+)(\/ar)?$/);
  if (roleMatch) {
    const id = roleMatch[1];
    const role = CAREER_ROLES.find((candidate) => candidate.id === id);
    if (role) {
      const english = rolePath(role);
      const arabic = rolePathAr(role);
      return [
        { hreflang: 'en', path: english },
        { hreflang: 'ar', path: arabic },
        { hreflang: 'x-default', path: english },
      ];
    }
  }
  // The record pages are built from the catalogues, like the role pages, so
  // their pairs are recognised from the address rather than listed by hand.
  const category = path.match(/^\/learning\/category\/([^/]+)(\/ar)?$/);
  if (category) {
    const english = `/learning/category/${category[1]}`;
    return [
      { hreflang: 'en', path: english },
      { hreflang: 'ar', path: `${english}/ar` },
      { hreflang: 'x-default', path: english },
    ];
  }

  const record = path.match(/^\/(learning\/course|opportunities)\/([^/]+)(\/ar)?$/);
  // `/opportunities/ar` is the index in Arabic, not a record called "ar".
  if (record && record[2] !== 'ar') {
    const [, family, id] = record;
    const english = `/${family}/${id}`;
    const arabic = `${english}/ar`;
    return [
      { hreflang: 'en', path: english },
      { hreflang: 'ar', path: arabic },
      { hreflang: 'x-default', path: english },
    ];
  }

  for (const [english, arabic] of BILINGUAL_PAIRS) {
    if (path === english || path === arabic) {
      return [
        { hreflang: 'en', path: english },
        { hreflang: 'ar', path: arabic },
        { hreflang: 'x-default', path: english },
      ];
    }
  }
  return undefined;
}

export interface PublicPageResult {
  html: string;
  status: number;
  contentType: string;
}

/**
 * Resolves a request path to a public page.
 *
 * `null` means the path is not a public page, and the caller should fall
 * through to the application. A resolved page always has a unique title and a
 * unique description, because each one is built from the entry it describes.
 */
export async function resolvePublicPage(
  pathname: string,
  search?: string | URLSearchParams
): Promise<PublicPageResult | null> {
  const path = pathname.replace(/\/+$/, '') || '/';
  const params = readSearchParams(search);

  let page: PublicPage | null = null;

  if (path === '/about/ar') {
    page = buildAboutPage('ar');
  } else if (path === '/about') {
    page = buildAboutPage();
  } else if (path === '/terms') {
    page = buildTermsPage();
  } else if (path === '/privacy') {
    page = buildPrivacyPage('en');
  } else if (path === '/privacy/ar') {
    page = buildPrivacyPage('ar');
  } else if (path === '/contact') {
    page = buildContactPage();
  } else if (path === '/contact/ar') {
    page = buildContactDocument('ar');
  } else if (path === '/business-information') {
    // The merchant-verification page: the business name, its location, the
    // address it answers on, the website and the legal documents.
    page = buildBusinessInformationPage('en');
  } else if (path === '/business-information/ar') {
    page = buildBusinessInformationPage('ar');
  } else if (path === '/refund-policy') {
    page = buildRefundPolicyPage('en');
  } else if (path === '/refund-policy/ar') {
    page = buildRefundPolicyPage('ar');
  } else if (path === '/answers') {
    // The answers page: the questions a person types before they know the
    // product's name, answered from what the product does today.
    page = buildAnswersPage('en');
  } else if (path === '/answers/ar') {
    page = buildAnswersPage('ar');
  } else if (path === '/faq') {
    // The server-rendered copy of the landing page's questions, so a crawler
    // that does not run JavaScript can read and quote the answers.
    page = buildFaqPage('en');
  } else if (path === '/faq/ar') {
    page = buildFaqPage('ar');
  } else if (path === '/careers/ar') {
    page = buildCareersIndexPage(params, 'ar');
  } else if (path === '/careers') {
    page = buildCareersIndexPage(params);
  } else if (path.startsWith('/careers/')) {
    const rest = decodeURIComponent(path.slice('/careers/'.length));
    const arabic = rest.endsWith('/ar');
    const slug = arabic ? rest.slice(0, -'/ar'.length) : rest;
    const role = CAREER_ROLES.find((candidate) => candidate.id === slug);
    if (role) page = buildRolePage(role, arabic ? 'ar' : 'en');
  } else if (path === '/learning/ar') {
    page = buildLearningIndexPage(await loadCourses(), params, 'ar');
  } else if (path === '/learning') {
    page = buildLearningIndexPage(await loadCourses(), params);
  } else if (path.startsWith('/learning/course/')) {
    const rest = decodeURIComponent(path.slice('/learning/course/'.length));
    const arabicRecord = rest.endsWith('/ar');
    const id = arabicRecord ? rest.slice(0, -'/ar'.length) : rest;
    const courses = await loadCourses();
    const course = courses.find((candidate) => candidate.id === id);
    if (course) page = buildCoursePage(course, arabicRecord ? 'ar' : 'en');
  } else if (path.startsWith('/learning/category/')) {
    const rest = decodeURIComponent(path.slice('/learning/category/'.length));
    const arabicCategory = rest.endsWith('/ar');
    const slug = arabicCategory ? rest.slice(0, -'/ar'.length) : rest;
    const courses = await loadCourses();
    const inCategory = courses.filter((course) => slugify(course.category) === slug);
    if (inCategory.length > 0) {
      page = buildLearningCategoryPage(
        inCategory[0].category,
        inCategory,
        arabicCategory ? 'ar' : 'en'
      );
    }
  } else if (path === '/opportunities/ar') {
    page = buildOpportunitiesIndexPage(await loadOpportunities(), params, Date.now(), 'ar');
  } else if (path === '/opportunities') {
    page = buildOpportunitiesIndexPage(await loadOpportunities(), params, Date.now());
  } else if (path.startsWith('/opportunities/')) {
    const rest = decodeURIComponent(path.slice('/opportunities/'.length));
    const arabicRecord = rest.endsWith('/ar');
    const id = arabicRecord ? rest.slice(0, -'/ar'.length) : rest;
    // A record's own page is looked up in the WHOLE catalogue, so a URL that
    // a search engine has already indexed keeps working whichever half of
    // the ecosystem the record belongs to.
    const opportunities = await loadOpportunities('all');
    const opportunity = opportunities.find((candidate) => candidate.id === id);
    if (opportunity) page = buildOpportunityPage(opportunity, arabicRecord ? 'ar' : 'en');
  }

  if (!page) return null;

  // One document, two addresses: the head of each says so.
  const alternates = alternatesFor(path);
  if (alternates) page = { ...page, alternates };

  return {
    html: renderPublicPage(page),
    status: page.path === '/terms' && !hasApprovedTerms() ? 503 : 200,
    contentType: 'text/html; charset=utf-8',
  };
}

/**
 * The home page's structured data.
 *
 * The home page itself is the single-page application, so its JSON-LD is
 * emitted by the client. The organisation and the website are the same
 * entities either way, and this keeps the two in step.
 */
export function homePageJsonLd(): Record<string, unknown>[] {
  return [organizationSchema(), websiteSchema()];
}

/**
 * The page shown when a public path does not exist.
 *
 * It answers with a 404 rather than letting the application's fallback answer
 * 200 with the home document: a crawler must be able to tell a missing page
 * from a real one, and a soft 404 would put a duplicate URL into the index.
 */
export function renderNotFoundPage(): string {
  const path = '/404';
  const description = 'The page you asked for is not here.';

  // The character carries the moment. It is the only page a visitor reaches
  // by mistake, so it is the one place where an apology with a face is worth
  // more than another paragraph of explanation.
  const body = `      <section class="hero">
        <div class="mascot-row">
          <img class="mascot" src="/mascot/facepalm-192.png" width="132" height="132" alt="Aionvia's cartoon character with a hand over his face" />
          <p class="mascot-line">This page isn't here. Let's get you back.</p>
        </div>
        <h1>Page not found</h1>
        <p class="lede">The page you asked for is not here. It may have moved, or the link may be wrong.</p>
        <div class="cta">
          <a class="button" href="/">Go to the home page</a>
          <a class="button secondary" href="/careers">Browse career roles</a>
        </div>
      </section>`;

  return renderPublicPage({
    path,
    title: `Page not found | ${SITE_NAME}`,
    description,
    body,
    noindex: true,
  });
}

export { BreadcrumbEntry };
