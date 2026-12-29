import {
  MY_CONTACT_COPY,
  MY_HOME_COPY,
  MY_NEWSROOM_COPY,
  MY_PAGE_TITLES,
  MY_PRODUCTS_COPY,
  MY_RECYCLE_COPY,
  MY_SERVICES_COPY,
} from '../data/myanmarData';
import {
  CONTACT_DATA,
  HOME_DATA,
  Language,
  NEWSROOM_DATA,
  PAGE_TITLES,
  PRODUCTS_DATA,
  PRODUCT_DETAILS,
  RECYCLE_DATA,
  RoutePath,
  SERVICES_DATA,
} from '../data/siteData';

export interface SearchEntry {
  route: RoutePath;
  title: string;
  snippet: string;
  keywords: string;
}

const VALID_ROUTES = new Set<string>(Object.keys(PAGE_TITLES));

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.trim().replace(/\/+$/, '') || '/';
  if (cleaned === '/' || cleaned === '') {
    return '/home';
  }
  const lower = cleaned.toLowerCase();
  if (VALID_ROUTES.has(lower)) {
    return lower as RoutePath;
  }
  return '/home';
}

export function normalizeLanguage(value: string | null | undefined): Language {
  if (!value) return 'en';
  const lower = value.trim().toLowerCase();
  if (lower === 'my' || lower === 'mm' || lower === 'myanmar') {
    return 'my';
  }
  return 'en';
}

export function getPageTitle(route: RoutePath, language: Language = 'en'): string {
  if (language === 'my') {
    return MY_PAGE_TITLES[route] || 'AstroNerd';
  }
  return PAGE_TITLES[route] || 'AstroNerd';
}

export type HeaderMode = 'hero-dark-bg' | 'hero-light-bg' | 'scrolled-indigo' | 'solid-white';

export function hasHeroBanner(route: RoutePath): boolean {
  return route === '/home' || route === '/recycle';
}

export function getHeaderMode(route: RoutePath, isScrolled: boolean): HeaderMode {
  if (!hasHeroBanner(route)) {
    return 'solid-white';
  }
  if (isScrolled) {
    return 'scrolled-indigo';
  }
  return route === '/recycle' ? 'hero-light-bg' : 'hero-dark-bg';
}

export function isRouteActive(currentRoute: RoutePath, targetPath?: RoutePath): boolean {
  if (!targetPath) return false;
  if (targetPath === '/products') {
    return currentRoute === '/products' || currentRoute.startsWith('/products/');
  }
  return currentRoute === targetPath;
}

export const SITE_SEARCH_INDEX: SearchEntry[] = [
  {
    route: '/home',
    title: 'Home — AstroNerd',
    snippet: HOME_DATA.headline + ' · Website, Application, Online Store, POS, UI UX, Payment, Client Support.',
    keywords: [
      HOME_DATA.headline,
      ...HOME_DATA.solutionsRow1.map((s) => `${s.title} ${s.description}`),
      ...HOME_DATA.solutionsRow2.map((s) => `${s.title} ${s.description}`),
      ...HOME_DATA.appsInService.map((a) => a.name),
      HOME_DATA.clientSupport.title,
      HOME_DATA.clientSupport.description,
    ].join(' '),
  },
  {
    route: '/recycle',
    title: 'Recycle — Revive. Reuse. Reconnect.',
    snippet: RECYCLE_DATA.heroSub,
    keywords: [
      RECYCLE_DATA.heroQuote,
      RECYCLE_DATA.heroSub,
      RECYCLE_DATA.capacitySection.options,
      RECYCLE_DATA.whatWeDo.title,
      RECYCLE_DATA.whatWeDo.intro,
      ...RECYCLE_DATA.whatWeDo.steps,
      RECYCLE_DATA.environmentalFocus.title,
      RECYCLE_DATA.environmentalFocus.description,
      RECYCLE_DATA.qualityProducts.title,
      RECYCLE_DATA.qualityProducts.description,
    ].join(' '),
  },
  {
    route: '/services',
    title: 'Getting Services',
    snippet: 'Website, Application development, Online Store packages & Project implementation and agreements.',
    keywords: [
      SERVICES_DATA.pageTitle,
      ...SERVICES_DATA.categories.flatMap((c) => [
        c.title,
        c.subtitle,
        ...c.columns.flatMap((col) => [col.heading, ...col.items]),
      ]),
      SERVICES_DATA.agreements.heading,
      SERVICES_DATA.agreements.purposeText,
      ...SERVICES_DATA.agreements.notes,
    ].join(' '),
  },
  {
    route: '/contact',
    title: 'Contact Us',
    snippet: `Eastern Region (${CONTACT_DATA.eastern.name}) & Western Region (${CONTACT_DATA.western.name})`,
    keywords: [
      CONTACT_DATA.pageTitle,
      CONTACT_DATA.eastern.region,
      CONTACT_DATA.eastern.name,
      CONTACT_DATA.eastern.role,
      CONTACT_DATA.eastern.phone,
      CONTACT_DATA.eastern.email,
      CONTACT_DATA.western.region,
      CONTACT_DATA.western.name,
      CONTACT_DATA.western.role,
      CONTACT_DATA.western.phone,
      CONTACT_DATA.western.email,
    ].join(' '),
  },
  {
    route: '/products',
    title: 'Our clients — Products',
    snippet: 'Enterprise Clients (PackX, Khint Power, LuuKyone, BurMeal, DropSwift, HostHub, Burma Insight, Ever New EV Group) & Other Clients.',
    keywords: [
      PRODUCTS_DATA.pageTitle,
      PRODUCTS_DATA.enterpriseHeading,
      ...PRODUCTS_DATA.enterpriseClients.flatMap((c) => [c.name, ...c.deliverables]),
      PRODUCTS_DATA.otherHeading,
      ...PRODUCTS_DATA.otherClients.map((c) => c.name),
    ].join(' '),
  },
  ...Object.entries(PRODUCT_DETAILS).map(([route, detail]) => ({
    route: route as RoutePath,
    title: `Products — ${detail.name}`,
    snippet:
      detail.type === 'showcase'
        ? `${detail.name}: Progressive Web App, Landing Page, UI UX Design, Admin Dashboard`
        : `${detail.name} — Live app in service`,
    keywords:
      detail.type === 'showcase'
        ? `${detail.name} ${detail.sections.map((s) => s.title).join(' ')}`
        : `${detail.name} ${detail.externalUrl}`,
  })),
  {
    route: '/newsroom',
    title: 'Newsroom',
    snippet: 'Tech industry roles beyond coding (Sayar Ko Ei Maung) & What is WordPress? (LayLine Sayar).',
    keywords: [
      NEWSROOM_DATA.pageTitle,
      NEWSROOM_DATA.article1.lead,
      NEWSROOM_DATA.article1.author,
      ...NEWSROOM_DATA.article1.subsections.flatMap((s) => [s.heading, ...s.paragraphs]),
      ...NEWSROOM_DATA.article1.otherRolesList.flatMap((r) => [r.bold, r.text]),
      NEWSROOM_DATA.article2.heading,
      NEWSROOM_DATA.article2.author,
      ...NEWSROOM_DATA.article2.paragraphsBeforeList,
      ...NEWSROOM_DATA.article2.listItems.flatMap((i) => [i.prefix, i.bold, i.suffix]),
      ...NEWSROOM_DATA.article2.paragraphsAfterList,
    ].join(' '),
  },
];

export const MY_SEARCH_INDEX: SearchEntry[] = [
  {
    route: '/home',
    title: 'ပင်မစာမျက်နှာ — AstroNerd',
    snippet: `${MY_HOME_COPY.headline} · ဝက်ဘ်ဆိုက်များ၊ အက်ပလီကေးရှင်းများ၊ အွန်လိူင်းစတိုးများ၊ POS`,
    keywords: [
      MY_HOME_COPY.headline,
      ...MY_HOME_COPY.solutionsRow1.map((s) => `${s.title} ${s.description}`),
      ...MY_HOME_COPY.solutionsRow2.map((s) => `${s.title} ${s.description}`),
      ...HOME_DATA.appsInService.map((a) => a.name),
      MY_HOME_COPY.clientSupport.title,
      MY_HOME_COPY.clientSupport.description,
    ].join(' '),
  },
  {
    route: '/recycle',
    title: 'Recycle — ရှင်သန်၊ ပြန်သုံးစွဲ၊ ပြန်လည်ချိတ်ဆက်',
    snippet: MY_RECYCLE_COPY.heroSub,
    keywords: [
      MY_RECYCLE_COPY.heroQuote,
      MY_RECYCLE_COPY.heroSub,
      MY_RECYCLE_COPY.capacitySection.options,
      MY_RECYCLE_COPY.whatWeDo.title,
      MY_RECYCLE_COPY.whatWeDo.intro,
      ...MY_RECYCLE_COPY.whatWeDo.steps,
      MY_RECYCLE_COPY.environmentalFocus.title,
      MY_RECYCLE_COPY.environmentalFocus.description,
      MY_RECYCLE_COPY.qualityProducts.title,
      MY_RECYCLE_COPY.qualityProducts.description,
    ].join(' '),
  },
  {
    route: '/services',
    title: 'ဝန်ဆောင်မှုများ',
    snippet: 'ဝက်ဘ်ဆိုက်၊ အက်ပလီကေးရှင်း၊ အွန်လိုင်းစတိုး တည်ဆောက်ခြင်းနှင့် သဘောတူညီမှုများ။',
    keywords: [
      MY_SERVICES_COPY.pageTitle,
      ...MY_SERVICES_COPY.categories.flatMap((c) => [
        c.title,
        c.subtitle,
        ...c.columns.flatMap((col) => [col.heading, ...col.items]),
      ]),
      MY_SERVICES_COPY.agreements.heading,
      MY_SERVICES_COPY.agreements.purposeText,
      ...MY_SERVICES_COPY.agreements.notes,
    ].join(' '),
  },
  {
    route: '/contact',
    title: 'ဆက်သွယ်ရန်',
    snippet: `${MY_CONTACT_COPY.eastern.region} (${MY_CONTACT_COPY.eastern.name}) & ${MY_CONTACT_COPY.western.region} (${MY_CONTACT_COPY.western.name})`,
    keywords: [
      MY_CONTACT_COPY.pageTitle,
      MY_CONTACT_COPY.eastern.region,
      MY_CONTACT_COPY.eastern.name,
      MY_CONTACT_COPY.eastern.role,
      MY_CONTACT_COPY.eastern.phone,
      MY_CONTACT_COPY.eastern.email,
      MY_CONTACT_COPY.western.region,
      MY_CONTACT_COPY.western.name,
      MY_CONTACT_COPY.western.role,
      MY_CONTACT_COPY.western.phone,
      MY_CONTACT_COPY.western.email,
    ].join(' '),
  },
  {
    route: '/products',
    title: 'လုပ်ငန်းများ — ထုတ်ကုန်များ',
    snippet: `${MY_PRODUCTS_COPY.enterpriseHeading} (PackX, Khint Power, LuuKyone, BurMeal, DropSwift, HostHub, Burma Insight, Ever New EV Group)`,
    keywords: [
      MY_PRODUCTS_COPY.pageTitle,
      MY_PRODUCTS_COPY.enterpriseHeading,
      ...PRODUCTS_DATA.enterpriseClients.flatMap((c) => [c.name, ...c.deliverables]),
      MY_PRODUCTS_COPY.otherHeading,
      ...PRODUCTS_DATA.otherClients.map((c) => c.name),
    ].join(' '),
  },
  ...Object.entries(PRODUCT_DETAILS).map(([route, detail]) => ({
    route: route as RoutePath,
    title: `ထုတ်ကုန်များ — ${detail.name}`,
    snippet:
      detail.type === 'showcase'
        ? `${detail.name}: Progressive Web App, Landing Page, UI UX Design, Admin Dashboard`
        : `${detail.name} — Live app in service`,
    keywords:
      detail.type === 'showcase'
        ? `${detail.name} ${detail.sections.map((s) => s.title).join(' ')}`
        : `${detail.name} ${detail.externalUrl}`,
  })),
  {
    route: '/newsroom',
    title: 'သတင်းများ',
    snippet: 'နည်းပညာဆက်စပ်အလုပ်များ (ဆရာကိုအိမောင်) & WordPress ဆိုတာဘာလဲ။ (LayLine Sayar)',
    keywords: [
      MY_NEWSROOM_COPY.pageTitle,
      MY_NEWSROOM_COPY.article1.lead,
      MY_NEWSROOM_COPY.article1.author,
      ...MY_NEWSROOM_COPY.article1.paragraphs,
      MY_NEWSROOM_COPY.article2.heading,
      MY_NEWSROOM_COPY.article2.author,
      ...MY_NEWSROOM_COPY.article2.paragraphs,
    ].join(' '),
  },
];

export function searchSiteContent(query: string, language: Language = 'en'): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return [];
  }
  const terms = q.split(/\s+/).filter(Boolean);
  const index = language === 'my' ? MY_SEARCH_INDEX : SITE_SEARCH_INDEX;
  return index.filter((entry) => {
    const haystack = `${entry.title} ${entry.snippet} ${entry.keywords}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
