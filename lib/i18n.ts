import type { ServiceSlug, BlogSlug, ClientSlug } from "./site";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isRtl(locale: Locale): boolean {
  return locale === "ar";
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Build a locale-aware path, e.g. localeHref("ar", "/services") -> "/ar/services". */
export function localeHref(locale: Locale, path = "/"): string {
  const clean = path.replace(/\/+$/, "");
  return `/${locale}${clean}/`;
}

// ---- Dictionary shape (both locales must satisfy this) -------------------

export interface ServiceContent {
  slug: ServiceSlug;
  title: string;
  tagline: string; // one-line promise
  summary: string; // short card description
  description: string[]; // full paragraphs for the service page
  descriptionHeading: string; // keyword-rich H2 above the description body
  deliverables: string[]; // bullet list of what's included
  process: { title: string; body: string }[]; // "How we work" steps, this service
  faq: { question: string; answer: string }[]; // service-specific FAQ, feeds FAQPage schema
  keyword: string; // primary SEO keyword the page targets
  metaTitle: string;
  metaDescription: string;
}

export interface ClientCase {
  slug: ClientSlug;
  name: string;
  tagline: string; // one-line description of the client
  services: string[]; // tags shown on the card + detail page
  summary: string; // short card blurb
  scope: string[]; // "Scope of work" paragraphs
  approach: string[]; // "How we worked" paragraphs
  linkLabel: string; // e.g. "View on Instagram" / "Visit website"
  metaTitle: string;
  metaDescription: string;
  galleryTitle?: string; // overrides work.galleryTitle when the gallery isn't from a social feed
  // Optional brand-identity showcase (see BRAND_SHOWCASE in lib/site.ts).
  // `captions` follow the order of the showcase's wide images, with one extra
  // caption at the end for the group of square images.
  brand?: {
    title: string;
    intro: string;
    captions: string[];
  };
  // Optional website showcase (see WEBSITE_SHOWCASE in lib/site.ts).
  website?: {
    title: string;
    intro: string;
    caption: string;
  };
}

export interface BlogPost {
  slug: BlogSlug;
  title: string;
  excerpt: string; // short teaser for cards
  // Full paragraphs for the post page. Four lightweight markup conventions:
  // "[label](url)" inline in a paragraph is parsed into a real link
  // (renderRichText in app/[locale]/blog/[slug]/page.tsx); a standalone
  // entry of exactly "![alt](/path.webp)" renders as a full-width inline
  // image instead of a paragraph; a standalone entry starting with "## "
  // renders as an H2 subheading; a standalone entry starting with "### "
  // renders as an H3 subheading. Everything else renders as plain text, so
  // posts using none of these conventions are unaffected.
  body: string[];
  category: string; // ties back to a service, e.g. "Branding"
  date: string; // ISO date, e.g. "2026-06-02"
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  ogImage?: string; // optional per-post OG override, e.g. "/og/my-post-og.webp"
}

export interface Dictionary {
  locale: Locale;
  dir: "ltr" | "rtl";
  nav: {
    home: string;
    services: string;
    work: string;
    blog: string;
    about: string;
    contact: string;
    startProject: string;
    menu: string;
    close: string;
    switchTo: string; // aria label for language toggle
    switchLabel: string; // short visible label ("عربي" / "EN")
  };
  common: {
    getInTouch: string;
    viewAllServices: string;
    exploreService: string;
    backToServices: string;
    backToWork: string;
    backToBlog: string;
    readArticle: string;
    call: string;
    email: string;
    location: string;
    scroll: string;
    whatsapp: string; // aria label for the floating WhatsApp button
    callUs: string; // aria label for the floating call button
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    heroEyebrow: string;
    heroTitleLead: string; // "We turn ideas into"
    heroTitleAccent: string; // "impact"
    heroSub: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSub: string;
    statementEyebrow: string;
    statement: string;
    statementBody: string;
    process: { number: string; title: string; body: string }[];
    workEyebrow: string;
    workTitle: string;
    workSub: string;
    blogEyebrow: string;
    blogTitle: string;
    blogSub: string;
    ctaTitle: string;
    ctaBody: string;
  };
  servicesPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    coverAlt: string;
    processTitle: string; // label above each service's "How we work" steps
    trustEyebrow: string;
    trustTitle: string;
    trustPoints: { title: string; body: string }[]; // shared local-credibility band, all service pages
    relatedWorkTitle: string; // label above the "see it in action" case studies
    faqTitle: string;
    moreServicesTitle: string; // label above the cross-links to other services
  };
  services: ServiceContent[];
  work: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    scopeTitle: string;
    approachTitle: string;
    galleryTitle: string;
    viewPost: string;
    watchVideo: string;
    clients: ClientCase[];
  };
  blog: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    posts: BlogPost[];
    // UI chrome for the editorial listing/detail redesign — not article
    // content, safe to extend without touching any post object.
    allCategoriesLabel: string; // "All" filter pill
    categoryNavLabel: string; // aria-label for the category filter group
    searchLabel: string; // aria-label for the search input
    searchPlaceholder: string;
    noResults: string; // shown when search/filter matches nothing
    loadMore: string;
    featuredLabel: string; // eyebrow above the featured article
    relatedTitle: string; // sidebar "Related Articles" module heading
    latestTitle: string; // sidebar "Latest Updates" module heading
    exploreTitle: string; // sidebar "Explore Topics" module heading
    continueReadingTitle: string; // end-of-article related-posts heading
    shareTitle: string; // aria-label for the share button group
    copyLink: string;
    linkCopied: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    story: string[];
    valuesTitle: string;
    values: { title: string; body: string }[];
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    formName: string;
    formEmail: string;
    formCountry: string; // aria-label for the phone country-code select
    formCountryGcc: string; // optgroup label for GCC countries
    formCountryOther: string; // optgroup label for the rest of the world
    formPhone: string;
    formCompany: string;
    formService: string;
    formServiceDefault: string;
    formServiceOther: string;
    formMessage: string;
    formSubmit: string;
    formSending: string;
    formNote: string;
    formError: string;
    successTitle: string;
    successBody: string;
    successClose: string;
    directTitle: string;
    hoursTitle: string;
    hours: string;
  };
  footer: {
    tagline: string;
    servicesTitle: string;
    companyTitle: string;
    connectTitle: string;
    rights: string;
    madeIn: string;
  };
}

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  const dict =
    locale === "ar"
      ? (await import("./content/ar")).default
      : (await import("./content/en")).default;
  return dict;
}
