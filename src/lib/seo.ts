import type { Metadata } from 'next';
import {
  BookCategory,
  Category,
  Course,
  OnlineBatchPageConfig,
  SiteSettings,
} from '@/src/types';
import { toBengaliNumber } from '@/src/utils/format';
import {
  CLASS_BENGALI_ORDINALS,
  categorySlugsMatch,
  courseMatchesAcademicBatch,
  courseMatchesCategorySlug,
  courseMatchesClass,
  normalizeCategorySlugKey,
  type JuniorClassNumber,
} from '@/src/lib/categoryMatching';
import {
  decodeCourseSlug,
  generateUnicodeCourseSlug,
  isReservedCategorySlug,
} from '@/src/lib/courseSlug';
import {
  NAVBAR_GROUP_PAGE_META,
  NAVBAR_GROUP_PATHS,
  parseNavbarGroupFromPath,
  resolveCategoryNavGroup,
} from '@/src/lib/navbarCategories';

export const DEFAULT_PUBLIC_SITE_URL = 'https://10msallcourses.com';
export const DEFAULT_SITE_NAME = '10 Minute School All Courses';
export const COURSE_BRAND_NAME = '10 Minute School All Courses';
export const SHORT_BRAND_HANDLE = '10msallcourses';
export const DEFAULT_SITE_TITLE =
  '10 Minute School All Courses — HSC, SSC, Class 6–10, Admission ও Skills কোর্স';
export const DEFAULT_SITE_DESCRIPTION =
  '10 Minute School All Courses-এ HSC 27/28, SSC, Class 6–10 অনলাইন ব্যাচ, বিশ্ববিদ্যালয় এডমিশন, Spoken English, IELTS ও স্কিলস কোর্সে সর্বোচ্চ ডিসকাউন্টে সরাসরি ভর্তি হোন।';
export const DEFAULT_OG_IMAGE_PATH = '/og-image.png';

export interface SeoFaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQ_ITEMS: readonly SeoFaqItem[] = [
  {
    question: '10 Minute School All Courses (10msallcourses.com) কী?',
    answer:
      '10 Minute School All Courses হলো ১০ মিনিট স্কুলের সকল একাডেমিক অনলাইন ব্যাচ (Class 6–10, SSC, HSC 27/28), বিশ্ববিদ্যালয় ও মেডিকেল এডমিশন, Spoken English, IELTS, স্কিলস ও ফ্রি কোর্স এবং 10MS বুক স্টোরের একটি নির্ভরযোগ্য ডিসকাউন্ট ও অ্যাফিলিয়েট মার্কেটপ্লেস।',
  },
  {
    question: 'এখান থেকে কোর্সে ভর্তি হলে কি বাড়তি ডিসকাউন্ট পাওয়া যায়?',
    answer:
      'হ্যাঁ, কোনো আলাদা প্রোমো কোড টাইপ করার ঝামেলা ছাড়াই আমাদের সরাসরি অনুমোদিত পার্টনার লিংকের মাধ্যমে ১০ মিনিট স্কুলের অফিশিয়াল পেমেন্ট গেটওয়েতে সর্বোচ্চ ডিসকাউন্টে ভর্তি হওয়া যায়।',
  },
  {
    question: 'কোন কোন শ্রেণি ও অনলাইন ব্যাচের কোর্স এখানে পাওয়া যায়?',
    answer:
      '৬ষ্ঠ, ৭ম, ৮ম, ৯ম (SSC 29), ১০ম শ্রেণি (SSC 27/28) থেকে শুরু করে HSC 26, HSC 27 ও HSC 28-এর বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা ও BEI বিভাগের পূর্ণাঙ্গ অনলাইন ব্যাচ পাওয়া যায়।',
  },
  {
    question: 'এডমিশন, Spoken English, IELTS ও স্কিলস কোর্স কীভাবে খুঁজে পাবো?',
    answer:
      'হোমপেজের সার্চ বার, ৩ডি ক্লাস সিলেক্টর অথবা উপরের নেভিগেশন মেনু থেকে সরাসরি ভর্তি পরীক্ষা (মেডিকেল, ভার্সিটি, ইঞ্জিনিয়ারিং), ভাষা শিক্ষা (Spoken English, IELTS), স্কিলস ও আইটি, ফ্রি কোর্স এবং 10MS বুক স্টোরে যেতে পারবেন।',
  },
  {
    question: 'ভর্তির পর ক্লাস ও বই কোথা থেকে পাবো?',
    answer:
      'পেমেন্ট সম্পন্ন হওয়ার সাথে সাথেই আপনার রেজিস্টার্ড নম্বর দিয়ে ১০ মিনিট স্কুল অ্যাপ ও ওয়েবসাইটে ক্লাস শুরু করতে পারবেন এবং মাস্টারবুক বা প্রিন্টেড বই সরাসরি ঠিকানায় ডেলিভারি পাবেন।',
  },
] as const;

const COMMON_SEO_KEYWORDS: readonly string[] = [
  '10 Minute School All Courses',
  '10 Minute School courses',
  '10ms All Courses',
  '10msallcourses',
  '10msallcourses.com',
  '10 Minute School online batch',
  '10 Minute School discount',
  '10ms promo code',
  'টেন মিনিট স্কুল কোর্স',
  '১০ মিনিট স্কুল সকল কোর্স',
  '১০ মিনিট স্কুল অনলাইন ব্যাচ',
];

function dedupeKeywords(extra: string[] = []): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of [...extra, ...COMMON_SEO_KEYWORDS]) {
    const clean = item.trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(clean);
  }
  return result;
}

function normalizePublicOrigin(raw?: string | null): string | null {
  if (!raw || !raw.trim()) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.toLowerCase();
    if (
      !host ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.endsWith('.local')
    ) {
      return null;
    }
    return `https://${parsed.host}`;
  } catch {
    return null;
  }
}

export function getSiteBaseUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.APP_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ];

  for (const candidate of candidates) {
    const validOrigin = normalizePublicOrigin(candidate);
    if (validOrigin) {
      return validOrigin;
    }
  }

  return DEFAULT_PUBLIC_SITE_URL;
}

export function resolveSiteOriginFromHeaders(headersList?: {
  get(name: string): string | null;
}): string {
  if (headersList) {
    const forwardedHost = headersList.get('x-forwarded-host')?.split(',')[0]?.trim();
    const rawHost = forwardedHost || headersList.get('host')?.split(',')[0]?.trim();
    const forwardedProto = headersList
      .get('x-forwarded-proto')
      ?.split(',')[0]
      ?.trim()
      .toLowerCase();

    if (rawHost) {
      const candidate = normalizePublicOrigin(
        `${forwardedProto === 'http' ? 'http' : 'https'}://${rawHost}`
      );
      if (candidate) {
        return candidate;
      }
    }
  }

  return getSiteBaseUrl();
}

function sanitizeOgText(value?: string | null): string {
  if (!value) return '';
  return value.replace(/\s+/g, ' ').trim();
}

function truncateAtWordBoundary(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, Math.max(0, maxLength - 3));
  const lastSpace = sliced.lastIndexOf(' ');
  const safeSlice =
    lastSpace > Math.floor(maxLength * 0.55) ? sliced.slice(0, lastSpace) : sliced;
  return `${safeSlice.replace(/[,.;:!?—-]+$/, '').trim()}...`;
}

function getEffectiveDiscountPercent(course: Course): number {
  if (course.discountPercent > 0) return Math.round(course.discountPercent);
  if (course.originalPrice > course.discountPrice && course.originalPrice > 0) {
    return Math.round(
      ((course.originalPrice - course.discountPrice) / course.originalPrice) * 100
    );
  }
  return 0;
}

export function formatCourseOgPriceSummary(course: Course): {
  shortPrice: string;
  detailPrefix: string;
} {
  if (course.discountPrice === 0) {
    return {
      shortPrice: 'সম্পূর্ণ ফ্রি',
      detailPrefix: 'কোর্স ফি: সম্পূর্ণ ফ্রি।',
    };
  }

  const discounted = `৳${toBengaliNumber(course.discountPrice)}`;
  const discountPct = getEffectiveDiscountPercent(course);

  if (course.originalPrice > course.discountPrice) {
    const original = `৳${toBengaliNumber(course.originalPrice)}`;
    const pctText = discountPct > 0 ? `${toBengaliNumber(discountPct)}% ছাড়` : '';
    return {
      shortPrice: pctText ? `${discounted} (${pctText})` : discounted,
      detailPrefix: pctText
        ? `কোর্স ফি: ${discounted} (পূর্বমূল্য ${original} · ${pctText})।`
        : `কোর্স ফি: ${discounted} (পূর্বমূল্য ${original})।`,
    };
  }

  return {
    shortPrice: discounted,
    detailPrefix: `কোর্স ফি: ${discounted}।`,
  };
}

export function buildCourseOgTitle(course: Course): string {
  const { shortPrice } = formatCourseOgPriceSummary(course);
  return `${sanitizeOgText(course.title)} — ${shortPrice} | ${COURSE_BRAND_NAME}`;
}

export function buildCourseOgDescription(course: Course): string {
  const { detailPrefix } = formatCourseOgPriceSummary(course);
  const rawSummary =
    sanitizeOgText(course.description) || sanitizeOgText(course.fullDescription);
  const brandSuffix = `— ${COURSE_BRAND_NAME}`;

  if (!rawSummary) {
    return `${detailPrefix} ${sanitizeOgText(course.title)} কোর্সে অনলাইনে ভর্তি হোন ${brandSuffix}।`;
  }

  const maxSummaryChars = Math.max(60, 195 - detailPrefix.length - brandSuffix.length - 2);
  const compactSummary = truncateAtWordBoundary(rawSummary, maxSummaryChars);
  return `${detailPrefix} ${compactSummary} ${brandSuffix}`;
}

export function buildCourseOgImageVersion(course: Course): string {
  const updatedMs = course.updatedAt ? Date.parse(course.updatedAt) : NaN;
  const imgSignal = course.imageUrl
    ? course.imageUrl.split('/').pop()?.slice(0, 12).replace(/[^a-zA-Z0-9_-]/g, '') || ''
    : 'default';
  if (Number.isFinite(updatedMs) && updatedMs > 0) {
    return `${course.id}-${Math.floor(updatedMs / 1000).toString(36)}-${imgSignal}`;
  }
  return `${course.id}-${imgSignal}`;
}

export function buildCourseOgImageUrl(course: Course, baseUrl: string): string {
  const safeBase = normalizePublicOrigin(baseUrl) || getSiteBaseUrl();
  if (!course.imageUrl || !course.imageUrl.trim()) {
    return `${safeBase}${DEFAULT_OG_IMAGE_PATH}`;
  }
  const version = buildCourseOgImageVersion(course);
  return `${safeBase}/og/course/${encodeURIComponent(version)}.jpg`;
}

function pickFeaturedCategoryOgImage(
  matchingCourses: Course[],
  baseUrl: string
): {
  ogImageUrl?: string;
  ogImageType?: 'image/png' | 'image/jpeg';
  ogImageAlt?: string;
} {
  const withThumbnail = matchingCourses
    .filter((c) => isPublicVisibleCourse(c) && Boolean(c.imageUrl && c.imageUrl.trim()))
    .sort((a, b) => {
      const aActive = a.status === 'active' ? 0 : 1;
      const bActive = b.status === 'active' ? 0 : 1;
      if (aActive !== bActive) return aActive - bActive;
      return (a.displayOrder || 9999) - (b.displayOrder || 9999);
    });

  const featured = withThumbnail[0];
  if (!featured) return {};
  return {
    ogImageUrl: buildCourseOgImageUrl(featured, baseUrl),
    ogImageType: 'image/jpeg',
    ogImageAlt: `${featured.title} — ${COURSE_BRAND_NAME}`,
  };
}

interface ResolvedRouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
  filterCourses: (allCourses: Course[]) => Course[];
  keywords?: string[];
  isAdmin?: boolean;
  noIndex?: boolean;
  siteName?: string;
  ogImageUrl?: string;
  ogImageAlt?: string;
  ogImageType?: 'image/png' | 'image/jpeg';
  ogExtraMeta?: Record<string, string>;
}

function normalizeSeoTitleWithBrand(rawTitle: string): string {
  const cleaned = sanitizeOgText(rawTitle)
    .replace(/\s*[—|-]\s*১০ মিনিট স্কুল\s*$/i, '')
    .replace(/\s*[—|-]\s*10msallcourses(?:\.com)?\s*$/i, '')
    .trim();
  if (!cleaned) return DEFAULT_SITE_TITLE;
  if (cleaned.toLowerCase().includes(DEFAULT_SITE_NAME.toLowerCase())) {
    return cleaned;
  }
  return `${cleaned} | ${DEFAULT_SITE_NAME}`;
}

function isPublicVisibleCourse(course: Course): boolean {
  return course.status === 'active' || course.status === 'closed';
}

function resolveRouteSeo(
  pathname: string,
  categories: Category[],
  settings?: SiteSettings | null,
  bookCategories: BookCategory[] = [],
  courses: Course[] = [],
  baseUrlOverride?: string,
  onlineBatchPageConfig?: OnlineBatchPageConfig | null
): ResolvedRouteSeo {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const effectiveBaseUrl = normalizePublicOrigin(baseUrlOverride) || getSiteBaseUrl();
  const withCourseOgFallback = (base: ResolvedRouteSeo): ResolvedRouteSeo => {
    const normalizedTitle =
      base.canonicalPath === '/' || base.isAdmin
        ? base.title
        : normalizeSeoTitleWithBrand(base.title);
    if (base.isAdmin || base.noIndex || base.ogImageUrl) {
      return {
        ...base,
        title: normalizedTitle,
        siteName: base.siteName || DEFAULT_SITE_NAME,
        keywords: base.keywords ? dedupeKeywords(base.keywords) : dedupeKeywords(),
      };
    }
    const featured = pickFeaturedCategoryOgImage(base.filterCourses(courses), effectiveBaseUrl);
    return {
      ...base,
      title: normalizedTitle,
      siteName: base.siteName || DEFAULT_SITE_NAME,
      keywords: base.keywords ? dedupeKeywords(base.keywords) : dedupeKeywords(),
      ...(featured.ogImageUrl ? featured : {}),
    };
  };

  if (clean.startsWith('/admin')) {
    return {
      title: 'অ্যাডমিন প্যানেল — 10msallcourses.com',
      description: '১০ মিনিট স্কুল কোর্স মার্কেটপ্লেসের অ্যাডমিন কন্ট্রোল প্যানেল।',
      canonicalPath: clean,
      filterCourses: () => [],
      isAdmin: true,
    };
  }

  const navGroupMatch = parseNavbarGroupFromPath(clean);
  if (navGroupMatch) {
    const groupMeta = NAVBAR_GROUP_PAGE_META[navGroupMatch.groupKey];
    const groupCats = categories
      .filter(
        (c) =>
          (c.status || 'active') === 'active' &&
          resolveCategoryNavGroup(c) === navGroupMatch.groupKey
      )
      .sort(
        (a, b) =>
          (Number(a.displayOrder) || 0) - (Number(b.displayOrder) || 0) ||
          (Number(a.id) || 0) - (Number(b.id) || 0)
      );

    if (navGroupMatch.categorySlug) {
      const selectedCat = groupCats.find((c) =>
        categorySlugsMatch(c.slug, navGroupMatch.categorySlug!)
      );
      const matchedSlug = selectedCat?.slug || navGroupMatch.categorySlug;
      return withCourseOgFallback({
        title: selectedCat
          ? `${selectedCat.name} — ${groupMeta.breadcrumbLabel} | ১০ মিনিট স্কুল`
          : groupMeta.seoTitle,
        description: selectedCat?.subtitle || groupMeta.seoDescription,
        canonicalPath: `${NAVBAR_GROUP_PATHS[navGroupMatch.groupKey]}/${encodeURIComponent(matchedSlug)}`,
        filterCourses: (all) =>
          all.filter(
            (c) =>
              isPublicVisibleCourse(c) && courseMatchesCategorySlug(c, matchedSlug)
          ),
      });
    }

    return withCourseOgFallback({
      title: groupMeta.seoTitle,
      description:
        groupCats.length > 0
          ? `${groupCats.map((c) => c.name).join(', ')} — ${groupMeta.seoDescription}`
          : groupMeta.seoDescription,
      canonicalPath: NAVBAR_GROUP_PATHS[navGroupMatch.groupKey],
      filterCourses: (all) =>
        all.filter(
          (c) =>
            isPublicVisibleCourse(c) &&
            groupCats.some((g) => courseMatchesCategorySlug(c, g.slug))
        ),
    });
  }

  if (clean === '/hsc/hsc-26' || clean === '/academic/hsc/hsc-26') {
    return withCourseOgFallback({
      title: 'HSC 26 অনলাইন ব্যাচ ও এডমিশন প্রস্তুতি — ১০ মিনিট স্কুল',
      description:
        'HSC ২০২৬ পরীক্ষার্থীদের জন্য শেষ মুহূর্তের রিভিশন, মডেল টেস্ট এবং ভার্সিটি, মেডিকেল ও ইঞ্জিনিয়ারিং এডমিশন অনলাইন ব্যাচ।',
      canonicalPath: '/hsc/hsc-26',
      filterCourses: (all) =>
        all.filter(
          (c) => isPublicVisibleCourse(c) && courseMatchesAcademicBatch(c, 'hsc-26')
        ),
    });
  }

  if (clean === '/hsc/hsc-27' || clean === '/academic/hsc/hsc-27') {
    return withCourseOgFallback({
      title: 'HSC 27 অনলাইন ব্যাচ (বিজ্ঞান, মানবিক, ব্যবসা) — ১০ মিনিট স্কুল',
      description:
        'HSC ২০২৭ ব্যাচের সম্পূর্ণ সিলেবাস লাইভ ক্লাস, লেকচার শিট, টেস্ট পেপার সলভ ও ডাউট সলভিং সাপোর্ট।',
      canonicalPath: '/hsc/hsc-27',
      filterCourses: (all) =>
        all.filter(
          (c) => isPublicVisibleCourse(c) && courseMatchesAcademicBatch(c, 'hsc-27')
        ),
    });
  }

  if (
    clean === '/online-batch' ||
    clean === '/hsc/hsc-28' ||
    clean === '/academic/hsc/hsc-28' ||
    clean === '/hsc' ||
    clean === '/academic/hsc' ||
    clean === '/academic'
  ) {
    const headerTitle = sanitizeOgText(onlineBatchPageConfig?.header?.title);
    const headerDesc = sanitizeOgText(onlineBatchPageConfig?.header?.description);
    return withCourseOgFallback({
      title: headerTitle
        ? `${headerTitle} — ১০ মিনিট স্কুল`
        : 'একাডেমিক অনলাইন ব্যাচ 2027 — ১০ মিনিট স্কুল',
      description:
        headerDesc ||
        'HSC 27, HSC 28 ও ৬ষ্ঠ–১০ম শ্রেণি (SSC 28 ও SSC 29) একাডেমিক অনলাইন ব্যাচের বিজ্ঞান, মানবিক, ব্যবসায় শিক্ষা ও সকল শ্রেণির পূর্ণাঙ্গ কোর্সসমূহ।',
      canonicalPath: '/online-batch',
      filterCourses: (all) =>
        all.filter(
          (c) =>
            isPublicVisibleCourse(c) &&
            (courseMatchesAcademicBatch(c, 'hsc-28') ||
              courseMatchesAcademicBatch(c, 'hsc-27') ||
              courseMatchesAcademicBatch(c, 'class-6') ||
              courseMatchesAcademicBatch(c, 'class-7') ||
              courseMatchesAcademicBatch(c, 'class-8') ||
              courseMatchesAcademicBatch(c, 'ssc-2028') ||
              courseMatchesAcademicBatch(c, 'ssc-2029'))
        ),
    });
  }

  if (
    clean === '/ssc/ssc-27' ||
    clean === '/academic/ssc/ssc-27' ||
    clean === '/class-10' ||
    clean === '/academic/class-10' ||
    clean === '/academic/class10' ||
    clean === '/ssc' ||
    clean === '/academic/ssc'
  ) {
    return withCourseOgFallback({
      title: 'SSC 27 (দশম শ্রেণি) অনলাইন ব্যাচ — ১০ মিনিট স্কুল',
      description:
        'দশম শ্রেণি ও SSC ২০২৭ বোর্ড পরীক্ষার পূর্ণাঙ্গ প্রস্তুতি, লাইভ ক্লাস, মডেল টেস্ট ও বোর্ড প্রশ্ন সমাধান।',
      canonicalPath: '/ssc/ssc-27',
      filterCourses: (all) =>
        all.filter(
          (c) => isPublicVisibleCourse(c) && courseMatchesAcademicBatch(c, 'ssc-2027')
        ),
    });
  }

  if (
    clean === '/ssc/ssc-29' ||
    clean === '/academic/ssc/ssc-29' ||
    clean === '/ssc-29' ||
    clean === '/class-9' ||
    clean === '/academic/class-9' ||
    clean === '/academic/class9'
  ) {
    const class9Cat = categories.find(
      (c) =>
        categorySlugsMatch(c.slug, 'class-9') ||
        categorySlugsMatch(c.slug, 'ssc-29') ||
        categorySlugsMatch(c.slug, 'ssc-2029') ||
        categorySlugsMatch(c.slug, '৯ম-শ্রেণি-ssc-29')
    );
    const resolvedSlug = class9Cat?.slug || 'class-9';
    return withCourseOgFallback({
      title: class9Cat?.name
        ? `${class9Cat.name} — ১০ মিনিট স্কুল`
        : '৯ম শ্রেণি (SSC 29) অনলাইন ব্যাচ — ১০ মিনিট স্কুল',
      description:
        class9Cat?.subtitle ||
        'নবম শ্রেণি ও SSC ২০২৯ ব্যাচের বাংলা, ইংরেজি, গণিত, বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষার পূর্ণাঙ্গ একাডেমিক ব্যাচ।',
      canonicalPath: `/${encodeURIComponent(resolvedSlug)}`,
      filterCourses: (all) =>
        all.filter(
          (c) =>
            isPublicVisibleCourse(c) &&
            (courseMatchesCategorySlug(c, resolvedSlug) ||
              courseMatchesAcademicBatch(c, 'ssc-2029'))
        ),
    });
  }

  if (clean === '/ssc/ssc-28' || clean === '/academic/ssc/ssc-28') {
    return withCourseOgFallback({
      title: 'SSC 28 অনলাইন ব্যাচ — ১০ মিনিট স্কুল',
      description:
        'SSC ২০২৮ ব্যাচের বাংলা, ইংরেজি, গণিত, বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষার পূর্ণাঙ্গ একাডেমিক ব্যাচ।',
      canonicalPath: '/ssc/ssc-28',
      filterCourses: (all) =>
        all.filter(
          (c) => isPublicVisibleCourse(c) && courseMatchesAcademicBatch(c, 'ssc-2028')
        ),
    });
  }

  const classMatch = clean.match(/^\/(?:academic\/)?class-?([5-8])$/);
  if (classMatch) {
    const num = Number(classMatch[1]) as JuniorClassNumber;
    const bnClass = CLASS_BENGALI_ORDINALS[num] || `${toBengaliNumber(num)}ম`;
    const dbCat = categories.find((c) => c.slug === `class-${num}`);
    return withCourseOgFallback({
      title: `${bnClass} শ্রেণি অনলাইন ব্যাচ — ১০ মিনিট স্কুল`,
      description:
        dbCat?.subtitle ||
        `টেন মিনিট স্কুলের ${bnClass} শ্রেণির বাংলা, ইংরেজি, গণিত ও বিজ্ঞান বিষয়ের লাইভ ক্লাস, লেকচার নোট ও সাপ্তাহিক পরীক্ষা।`,
      canonicalPath: `/class-${num}`,
      filterCourses: (all) =>
        all.filter((c) => isPublicVisibleCourse(c) && courseMatchesClass(c, num)),
    });
  }

  if (
    clean === '/free-course' ||
    clean === '/free' ||
    clean === '/free-courses' ||
    clean === '/category/free-course' ||
    clean === '/categories/free-course'
  ) {
    const freeCat = categories.find((c) => c.slug === 'free-course');
    return withCourseOgFallback({
      title: `${freeCat?.name || 'ফ্রি কোর্স'} — ১০ মিনিট স্কুল`,
      description:
        freeCat?.subtitle ||
        'শিক্ষার্থীদের জন্য ১০ মিনিট স্কুলের সম্পূর্ণ বিনামূল্যের কোর্স, মাস্টারক্লাস ও লার্নিং কনটেন্ট।',
      canonicalPath: '/free-course',
      filterCourses: (all) =>
        all.filter(
          (c) => isPublicVisibleCourse(c) && courseMatchesCategorySlug(c, 'free-course')
        ),
    });
  }

  if (
    clean === '/language-learning' ||
    clean === '/categories/language-learning' ||
    clean === '/category/language-learning'
  ) {
    return withCourseOgFallback({
      title: 'ভাষা শিক্ষা কোর্স (Spoken English ও IELTS) — ১০ মিনিট স্কুল',
      description:
        'ঘরে বসে Spoken English, IELTS Complete, English Grammar ও বিদেশি ভাষা শেখার জনপ্রিয় অনলাইন কোর্সে সরাসরি ছাড়ে ভর্তি হোন।',
      canonicalPath: '/language-learning',
      filterCourses: (all) =>
        all.filter(
          (c) =>
            isPublicVisibleCourse(c) &&
            courseMatchesCategorySlug(c, 'language-learning')
        ),
    });
  }

  if (clean === '/skills' || clean === '/category/skills' || clean === '/categories/skills') {
    const skillsCat = categories.find((c) => c.slug === 'skills');
    return withCourseOgFallback({
      title: `${skillsCat?.name || 'স্কিলস ও আইটি'} কোর্সসমূহ — ১০ মিনিট স্কুল`,
      description:
        skillsCat?.subtitle ||
        'স্পোকেন ইংলিশ, ফ্রিল্যান্সিং, ওয়েব ডেভেলপমেন্ট, ডিজিটাল মার্কেটিং ও প্রফেশনাল ক্যারিয়ার স্কিল কোর্সসমূহ।',
      canonicalPath: '/skills',
      filterCourses: (all) =>
        all.filter(
          (c) => isPublicVisibleCourse(c) && courseMatchesCategorySlug(c, 'skills')
        ),
    });
  }

  if (
    clean === '/admission' ||
    clean === '/category/admission' ||
    clean === '/categories/admission'
  ) {
    const admissionCat = categories.find((c) => c.slug === 'admission');
    if (admissionCat) {
      return withCourseOgFallback({
        title: `${admissionCat.name} — ১০ মিনিট স্কুল`,
        description:
          admissionCat.subtitle ||
          NAVBAR_GROUP_PAGE_META.admission.seoDescription,
        canonicalPath: `/${encodeURIComponent(admissionCat.slug)}`,
        filterCourses: (all) =>
          all.filter(
            (c) => isPublicVisibleCourse(c) && courseMatchesCategorySlug(c, admissionCat.slug)
          ),
      });
    }
    const admissionGroupMeta = NAVBAR_GROUP_PAGE_META.admission;
    const admissionGroupCats = categories.filter(
      (c) => (c.status || 'active') === 'active' && resolveCategoryNavGroup(c) === 'admission'
    );
    return withCourseOgFallback({
      title: admissionGroupMeta.seoTitle,
      description:
        admissionGroupCats.length > 0
          ? `${admissionGroupCats.map((c) => c.name).join(', ')} — ${admissionGroupMeta.seoDescription}`
          : admissionGroupMeta.seoDescription,
      canonicalPath: NAVBAR_GROUP_PATHS.admission,
      filterCourses: (all) =>
        all.filter(
          (c) =>
            isPublicVisibleCourse(c) &&
            admissionGroupCats.some((g) => courseMatchesCategorySlug(c, g.slug))
        ),
    });
  }

  if (
    clean === '/books' ||
    clean === '/book-store' ||
    clean === '/category/books' ||
    clean === '/categories/books' ||
    clean.startsWith('/books/')
  ) {
    const rawBookCatSlug = clean.startsWith('/books/')
      ? clean.slice('/books/'.length).split('/')[0]
      : '';
    const bookCatSlug = rawBookCatSlug
      ? decodeCourseSlug(rawBookCatSlug).normalize('NFC')
      : '';
    const matchedBookCat = bookCatSlug
      ? bookCategories.find(
          (cat) => cat.slug.normalize('NFC').toLowerCase() === bookCatSlug.toLowerCase()
        )
      : undefined;

    return {
      title: matchedBookCat
        ? `${matchedBookCat.sectionTitle || matchedBookCat.name} — 10MS বুক স্টোর | ${DEFAULT_SITE_NAME}`
        : `10MS বুক স্টোর — মাস্টারবুক ও প্রয়োজনীয় বই | ${DEFAULT_SITE_NAME}`,
      description:
        matchedBookCat?.subtitle ||
        'এইচএসসি, এসএসসি, অষ্টম, ৭ম ও ৬ষ্ঠ শ্রেণির সেরা প্রিন্টেড মাস্টারবুক, লেকচার গাইড ও শিক্ষাউপকরণ সরাসরি 10 Minute School All Courses বুক স্টোর থেকে অর্ডার করুন।',
      canonicalPath: matchedBookCat ? `/books/${matchedBookCat.slug}` : '/books',
      filterCourses: () => [],
      siteName: DEFAULT_SITE_NAME,
      keywords: dedupeKeywords([
        '10ms book store',
        '10 Minute School books',
        '১০ মিনিট স্কুল বই',
        'মাস্টারবুক',
        matchedBookCat?.name || '',
      ]),
    };
  }

  const resolveDynamicCategorySeo = (rawSlug: string): ResolvedRouteSeo => {
    const normalizedSlug = normalizeCategorySlugKey(rawSlug);
    const cat = categories.find((c) => categorySlugsMatch(c.slug, normalizedSlug));
    const resolvedSlug = cat?.slug || normalizedSlug;
    const encodedCanonical = `/${encodeURIComponent(resolvedSlug)}`;

    if (!cat && (resolvedSlug === 'hsc-28' || resolvedSlug === 'hsc-27')) {
      const groupKey = resolvedSlug === 'hsc-28' ? 'hsc28' : 'hsc27';
      const groupCats = categories.filter(
        (c) => (c.status || 'active') === 'active' && resolveCategoryNavGroup(c) === groupKey
      );
      if (groupCats.length > 0) {
        const groupLabel =
          resolvedSlug === 'hsc-28'
            ? 'HSC 28 অনলাইন ব্যাচ ও বিভাগসমূহ'
            : 'HSC 27 অনলাইন ব্যাচ';
        return withCourseOgFallback({
          title: `${groupLabel} — ১০ মিনিট স্কুল`,
          description: `${groupCats.map((c) => c.name).join(', ')} — সকল বিভাগের অনলাইন ব্যাচ ও কোর্সসমূহ বিশেষ ছাড়ে দেখুন।`,
          canonicalPath: encodedCanonical,
          filterCourses: (all) =>
            all.filter(
              (c) =>
                isPublicVisibleCourse(c) &&
                (groupCats.some((g) => courseMatchesCategorySlug(c, g.slug)) ||
                  courseMatchesAcademicBatch(c, resolvedSlug))
            ),
        });
      }
    }

    return withCourseOgFallback({
      title: cat ? `${cat.name} — ১০ মিনিট স্কুল` : 'কোর্স ক্যাটালগ — ১০ মিনিট স্কুল',
      description:
        cat?.subtitle ||
        `টেন মিনিট স্কুলের ${cat?.name || resolvedSlug} ক্যাটাগরির সকল অনলাইন কোর্স ও ব্যাচ ডিসকাউন্টেড মূল্যে দেখুন।`,
      canonicalPath: encodedCanonical,
      filterCourses: (all) =>
        all.filter(
          (c) => isPublicVisibleCourse(c) && courseMatchesCategorySlug(c, resolvedSlug)
        ),
    });
  };

  if (clean.startsWith('/category/') || clean.startsWith('/categories/')) {
    const rawSlug = clean.split('/').filter(Boolean)[1] || '';
    return resolveDynamicCategorySeo(rawSlug);
  }

  if (clean.startsWith('/courses/')) {
    const rawSlug = clean.slice('/courses/'.length).split('/')[0] || '';
    const targetSlug = decodeCourseSlug(rawSlug).normalize('NFC');
    const normalizedTarget = generateUnicodeCourseSlug(targetSlug);
    const matchedCourse =
      courses.find(
        (c) =>
          isPublicVisibleCourse(c) &&
          (c.slug.normalize('NFC') === targetSlug ||
            c.slug === rawSlug ||
            c.slug.normalize('NFC').toLowerCase() === targetSlug.toLowerCase())
      ) ||
      (normalizedTarget
        ? courses.find(
            (c) =>
              isPublicVisibleCourse(c) &&
              generateUnicodeCourseSlug(c.slug) === normalizedTarget
          )
        : undefined);
    if (matchedCourse) {
      const title = buildCourseOgTitle(matchedCourse);
      const description = buildCourseOgDescription(matchedCourse);
      const ogImageUrl = buildCourseOgImageUrl(matchedCourse, effectiveBaseUrl);

      return {
        title,
        description,
        canonicalPath: `/courses/${encodeURIComponent(matchedCourse.slug)}`,
        filterCourses: () => [matchedCourse],
        keywords: dedupeKeywords([
          matchedCourse.title,
          matchedCourse.categorySlug,
          '10 Minute School course discount',
        ]),
        siteName: DEFAULT_SITE_NAME,
        ogImageUrl,
        ogImageAlt: `${matchedCourse.title} — ${DEFAULT_SITE_NAME}`,
        ogImageType: 'image/jpeg',
        ogExtraMeta: {
          'product:price:amount': String(matchedCourse.discountPrice),
          'product:price:currency': 'BDT',
          'og:price:amount': String(matchedCourse.discountPrice),
          'og:price:currency': 'BDT',
        },
      };
    }

    return {
      title: `কোর্স পাওয়া যায়নি | ${DEFAULT_SITE_NAME}`,
      description: DEFAULT_SITE_DESCRIPTION,
      canonicalPath: clean,
      filterCourses: () => [],
      noIndex: true,
      siteName: DEFAULT_SITE_NAME,
    };
  }

  const cleanSegments = clean.split('/').filter(Boolean);
  if (cleanSegments.length === 1) {
    const rawSlug = cleanSegments[0] || '';
    const decodedSlug = decodeCourseSlug(rawSlug).normalize('NFC');
    if (decodedSlug && !isReservedCategorySlug(decodedSlug)) {
      const normalizedSlug = normalizeCategorySlugKey(decodedSlug);
      const matchedCat = categories.find((c) => categorySlugsMatch(c.slug, normalizedSlug));
      if (
        matchedCat ||
        normalizedSlug === 'hsc-28' ||
        normalizedSlug === 'hsc-27' ||
        normalizedSlug === 'ssc-29' ||
        normalizedSlug === 'class-9' ||
        normalizedSlug === 'school'
      ) {
        return resolveDynamicCategorySeo(matchedCat?.slug || decodedSlug);
      }
    }
  }

  void settings;
  return {
    title: DEFAULT_SITE_TITLE,
    description: DEFAULT_SITE_DESCRIPTION,
    canonicalPath: '/',
    filterCourses: (all) => all.filter(isPublicVisibleCourse),
    keywords: dedupeKeywords([
      'HSC 27 online batch',
      'HSC 28 online batch',
      'SSC 27 online batch',
      'SSC 28 online batch',
      'SSC 29 class 9',
      'Class 6 online batch 10 Minute School',
      'Class 7 online batch 10 Minute School',
      'Class 8 online batch 10 Minute School',
      '10 Minute School admission course',
      'Spoken English 10 Minute School',
      'IELTS Complete 10 Minute School',
      '10 Minute School skills course',
      '10ms free course',
      '10ms book store',
      'টেন মিনিট স্কুল কোর্স ডিসকাউন্ট',
      '১০ মিনিট স্কুল এডমিশন কোর্স',
    ]),
    siteName: DEFAULT_SITE_NAME,
  };
}

export function buildCourseSeoMetadata(
  course: Course | null | undefined,
  rawSlug: string,
  originOverride?: string
): Metadata {
  const baseUrl = normalizePublicOrigin(originOverride) || getSiteBaseUrl();
  const safePath = `/courses/${encodeURIComponent(rawSlug)}`;

  if (!course || !isPublicVisibleCourse(course)) {
    return buildSeoMetadata(safePath, [], null, [], [], baseUrl);
  }

  return buildSeoMetadata(
    `/courses/${encodeURIComponent(course.slug)}`,
    [],
    null,
    [],
    [course],
    baseUrl
  );
}

export function buildSeoMetadata(
  pathname: string,
  categories: Category[],
  settings?: SiteSettings | null,
  bookCategories: BookCategory[] = [],
  courses: Course[] = [],
  originOverride?: string,
  onlineBatchPageConfig?: OnlineBatchPageConfig | null
): Metadata {
  const baseUrl = normalizePublicOrigin(originOverride) || getSiteBaseUrl();
  const resolved = resolveRouteSeo(
    pathname,
    categories,
    settings,
    bookCategories,
    courses,
    baseUrl,
    onlineBatchPageConfig
  );

  if (resolved.isAdmin) {
    return {
      title: resolved.title,
      description: resolved.description,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl =
    resolved.canonicalPath === '/' ? baseUrl : `${baseUrl}${resolved.canonicalPath}`;
  const siteName = resolved.siteName || DEFAULT_SITE_NAME;
  const ogImageUrl = resolved.ogImageUrl || `${baseUrl}${DEFAULT_OG_IMAGE_PATH}`;
  const ogImageType = resolved.ogImageType || 'image/png';
  const ogImageAlt =
    resolved.ogImageAlt ||
    (resolved.title === DEFAULT_SITE_NAME
      ? `${DEFAULT_SITE_NAME} — 10 Minute School Courses`
      : `${resolved.title} — ${siteName}`);

  return {
    applicationName: siteName,
    title: resolved.title,
    description: resolved.description,
    keywords: resolved.keywords || dedupeKeywords(),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !resolved.noIndex,
      follow: !resolved.noIndex,
      googleBot: {
        index: !resolved.noIndex,
        follow: !resolved.noIndex,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: resolved.title,
      description: resolved.description,
      url: canonicalUrl,
      type: 'website',
      locale: 'bn_BD',
      siteName,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: ogImageType,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolved.title,
      description: resolved.description,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
  };
}

export function buildStructuredData(
  pathname: string,
  categories: Category[],
  courses: Course[],
  settings?: SiteSettings | null,
  originOverride?: string,
  onlineBatchPageConfig?: OnlineBatchPageConfig | null
) {
  const baseUrl = normalizePublicOrigin(originOverride) || getSiteBaseUrl();
  const resolved = resolveRouteSeo(
    pathname,
    categories,
    settings,
    [],
    courses,
    baseUrl,
    onlineBatchPageConfig
  );
  if (resolved.isAdmin) return null;

  const matched = resolved
    .filterCourses(courses)
    .sort((a, b) => (a.status === 'active' ? 0 : 1) - (b.status === 'active' ? 0 : 1))
    .slice(0, 20);
  const pageUrl =
    resolved.canonicalPath === '/' ? baseUrl : `${baseUrl}${resolved.canonicalPath}`;
  const isCoursePage = resolved.canonicalPath.startsWith('/courses/') && matched.length === 1;
  const crumbName = isCoursePage
    ? matched[0].title
    : resolved.title.split(' — ')[0].split(' | ')[0];

  const socialLinks = [
    settings?.facebookLink,
    settings?.youtubeLink,
    settings?.instagramLink,
  ].filter((link): link is string => Boolean(link && /^https?:\/\//i.test(link)));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: DEFAULT_SITE_NAME,
        alternateName: [
          '10ms All Courses',
          SHORT_BRAND_HANDLE,
          '10msallcourses.com',
          '১০ মিনিট স্কুল সকল কোর্স',
          'টেন মিনিট স্কুল কোর্স',
        ],
        url: baseUrl,
        ...(socialLinks.length > 0 ? { sameAs: socialLinks } : {}),
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/icon-512.png`,
          width: 512,
          height: 512,
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: DEFAULT_SITE_NAME,
        alternateName: [
          '10ms All Courses',
          SHORT_BRAND_HANDLE,
          '10msallcourses.com',
          '১০ মিনিট স্কুল কোর্স',
          'টেন মিনিট স্কুল অল কোর্স',
        ],
        inLanguage: 'bn-BD',
        publisher: { '@id': `${baseUrl}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${baseUrl}/?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': isCoursePage ? 'WebPage' : 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: resolved.title,
        description: resolved.description,
        isPartOf: { '@id': `${baseUrl}/#website` },
        inLanguage: 'bn-BD',
      },
      ...(resolved.canonicalPath !== '/'
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: DEFAULT_SITE_NAME,
                  item: baseUrl,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: crumbName,
                  item: pageUrl,
                },
              ],
            },
          ]
        : []),
      ...(resolved.canonicalPath === '/'
        ? [
            {
              '@type': 'FAQPage',
              '@id': `${baseUrl}/#faq`,
              mainEntity: HOMEPAGE_FAQ_ITEMS.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
      ...(isCoursePage
        ? [
            {
              '@type': 'Course',
              '@id': `${pageUrl}#course`,
              name: matched[0].title,
              url: pageUrl,
              description: truncateAtWordBoundary(
                sanitizeOgText(matched[0].description) || sanitizeOgText(matched[0].title),
                220
              ),
              inLanguage: 'bn-BD',
              image:
                matched[0].imageUrl && matched[0].imageUrl.startsWith('https://')
                  ? matched[0].imageUrl
                  : `${baseUrl}/icon-512.png`,
              provider: { '@type': 'Organization', name: '10 Minute School' },
              offers: {
                '@type': 'Offer',
                priceCurrency: 'BDT',
                price: matched[0].discountPrice,
                availability:
                  matched[0].status === 'active'
                    ? 'https://schema.org/InStock'
                    : 'https://schema.org/SoldOut',
                url: pageUrl,
              },
            },
          ]
        : []),
      ...(matched.length > 0 && !isCoursePage
        ? [
            {
              '@type': 'ItemList',
              name: resolved.title,
              numberOfItems: matched.length,
              itemListElement: matched.map((course, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                  '@type': 'Course',
                  name: course.title,
                  url: `${baseUrl}/courses/${encodeURIComponent(course.slug)}`,
                  description: truncateAtWordBoundary(
                    sanitizeOgText(course.description) || sanitizeOgText(course.title),
                    180
                  ),
                  image:
                    course.imageUrl && course.imageUrl.startsWith('https://')
                      ? course.imageUrl
                      : `${baseUrl}/icon-512.png`,
                  provider: {
                    '@type': 'Organization',
                    name: '10 Minute School',
                  },
                  offers: {
                    '@type': 'Offer',
                    priceCurrency: 'BDT',
                    price: course.discountPrice,
                    availability:
                      course.status === 'active'
                        ? 'https://schema.org/InStock'
                        : 'https://schema.org/SoldOut',
                    url: `${baseUrl}/courses/${encodeURIComponent(course.slug)}`,
                  },
                },
              })),
            },
          ]
        : []),
    ],
  };
}

/** Public courses shown on a route; used for sitemap lastmod from real course dates. */
export function getRouteCourses(
  pathname: string,
  categories: Category[],
  courses: Course[]
): Course[] {
  const resolved = resolveRouteSeo(pathname, categories, null, [], courses);
  return resolved.filterCourses(courses);
}
