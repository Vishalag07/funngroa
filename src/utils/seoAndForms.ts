import {
  COMPANY_FAQS,
  FUNNGRO_LINKS,
  FUNNGRO_ORGANIZATION,
  TEEN_FAQS,
  type FaqItem,
} from '../data/funngroData';

export type PageRoute = 'teen' | 'company';

export interface SeoConfig {
  route: PageRoute;
  title: string;
  description: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  keywords: string[];
  schemas: Record<string, unknown>[];
}

export interface CompanyEnquiryInput {
  companyName: string;
  contactName: string;
  workEmail: string;
  phone: string;
  category: string;
  projectBrief: string;
}

export interface CompanyEnquiryValidation {
  isValid: boolean;
  errors: Partial<Record<keyof CompanyEnquiryInput, string>>;
}

export function resolveRoute(pathname: string): PageRoute {
  const normalized = pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';
  if (normalized === '/company' || normalized === '/for-brands') {
    return 'company';
  }
  return 'teen';
}

export function getAppStoreUrlForDevice(userAgent: string, maxTouchPoints = 0): string {
  const isAppleMobile = /iPhone|iPad|iPod/i.test(userAgent);
  const isAppleMac = /Macintosh|Mac OS X/i.test(userAgent) || (/Mac/i.test(userAgent) && maxTouchPoints > 1);
  if (isAppleMobile || isAppleMac) {
    return FUNNGRO_LINKS.appStore;
  }
  return FUNNGRO_LINKS.googlePlay;
}

export function redirectToDeviceAppStore(): void {
  const storeUrl = getAppStoreUrlForDevice(
    typeof navigator !== 'undefined' ? navigator.userAgent : '',
    typeof navigator !== 'undefined' ? navigator.maxTouchPoints ?? 0 : 0,
  );
  if (typeof window !== 'undefined' && window.self !== window.top) {
    const link = document.createElement('a');
    link.href = storeUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  } else if (typeof window !== 'undefined') {
    window.location.assign(storeUrl);
  }
}

export function formatAnimatedStat(target: number, progress: number, suffix: string): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const current = Math.round(target * clamped);
  return `${current.toLocaleString('en-IN')}${suffix}`;
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildSeoMetadata(route: PageRoute, baseOrigin = 'https://www.funngro.com'): SeoConfig {
  const cleanOrigin = baseOrigin.replace(/\/+$/, '');
  const isTeen = route === 'teen';
  const canonicalUrl = `${cleanOrigin}/${route}`;

  const title = isTeen
    ? 'Funngro for Teens | Earn Money Online & Build Skills in India'
    : 'Funngro for Companies | Hire Young Talent in India';

  const description = isTeen
    ? 'Discover real earning opportunities for teens and students in India with Funngro. Work on brand projects, develop practical skills and gain experience.'
    : "Connect with India's emerging young talent through Funngro. Discover creators, research contributors and project-based talent for your business.";

  const keywords = isTeen
    ? [
        'earn money online for teens in India',
        'online jobs for students',
        'freelance projects for students',
        'part-time jobs for teenagers in India',
        'earn money as a student',
        'online earning opportunities for students',
        'skill development for teenagers',
        'student freelance opportunities',
      ]
    : [
        'hire young talent in India',
        'hire Gen Z talent',
        'youth marketing platform India',
        'student talent platform',
        'brand promotion campaigns',
        'social media marketing services',
        'market research for brands',
        'campus marketing in India',
        'youth engagement platform',
      ];

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: FUNNGRO_ORGANIZATION.brandName,
    legalName: FUNNGRO_ORGANIZATION.legalName,
    url: 'https://www.funngro.com',
    email: isTeen ? 'teenlancer@funngro.com' : 'hello@funngro.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2105 Wing F, Fantasy Land, CTS No 1, Opp Majas Depot, Jogeshwari East, J.V. Link Road',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400060',
      addressCountry: 'IN',
    },
    sameAs: [
      'https://www.instagram.com/fun.n.gro',
      'https://www.linkedin.com/company/funngro/',
      'https://www.youtube.com/@funngro_India',
      'https://x.com/funngroofficial',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Funngro',
    url: 'https://www.funngro.com',
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Funngro',
        item: `${cleanOrigin}/teen`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isTeen ? 'For Teens' : 'For Companies',
        item: canonicalUrl,
      },
    ],
  };

  const faqSchema = buildFaqSchema(isTeen ? TEEN_FAQS : COMPANY_FAQS);

  return {
    route,
    title,
    description,
    canonicalUrl,
    ogTitle: title,
    ogDescription: description,
    keywords,
    schemas: [organizationSchema, websiteSchema, breadcrumbSchema, faqSchema],
  };
}

export function validateCompanyEnquiry(input: CompanyEnquiryInput): CompanyEnquiryValidation {
  const errors: Partial<Record<keyof CompanyEnquiryInput, string>> = {};

  if (!input.companyName.trim() || input.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or brand name.';
  }

  if (!input.contactName.trim() || input.contactName.trim().length < 2) {
    errors.contactName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!input.workEmail.trim() || !emailRegex.test(input.workEmail.trim())) {
    errors.workEmail = 'Please enter a valid work email address.';
  }

  if (input.phone.trim()) {
    const digits = input.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      errors.phone = 'Enter a valid 10-digit Indian phone number (or leave blank).';
    }
  }

  if (!input.category.trim()) {
    errors.category = 'Please choose a project category.';
  }

  if (!input.projectBrief.trim() || input.projectBrief.trim().length < 15) {
    errors.projectBrief = 'Please add at least 15 characters describing your project goals.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
