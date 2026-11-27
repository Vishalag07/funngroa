import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Layers,
  Mail,
  Play,
  ShieldCheck,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  COMPANY_BENEFITS,
  COMPANY_CATEGORIES,
  COMPANY_FAQS,
  COMPANY_STATS,
  COMPANY_STEPS,
  COMPANY_USE_CASES,
  FUNNGRO_LINKS,
  FUNNGRO_ORGANIZATION,
  REPRESENTATIVE_OUTCOMES,
  VERIFIED_PARTNER_BRANDS,
} from '../data/funngroData';
import {
  type CompanyEnquiryInput,
  type PageRoute,
  validateCompanyEnquiry,
} from '../utils/seoAndForms';
import { BrandWallMarquee } from './BrandWallMarquee';
import { CategoryIcon } from './CategoryIcon';
import { CtaBanner } from './CtaBanner';
import { FaqAccordion } from './FaqAccordion';
import { FeaturedInMarquee } from './FeaturedInMarquee';
import { ReusableHero } from './ReusableHero';
import { StatisticsStrip } from './StatisticsStrip';

interface CompanyLandingPageProps {
  onNavigate: (target: PageRoute, hash?: string) => void;
  onOpenSharkTank: () => void;
  focusBriefSignal?: number;
}

export const CompanyLandingPage: React.FC<CompanyLandingPageProps> = ({
  onNavigate,
  onOpenSharkTank,
}) => {
  const companyInputRef = useRef<HTMLInputElement | null>(null);
  const [enquiryMode, setEnquiryMode] = useState<'project' | 'team'>('project');
  const [formState, setFormState] = useState<CompanyEnquiryInput>({
    companyName: '',
    contactName: '',
    workEmail: '',
    phone: '',
    category: COMPANY_CATEGORIES[0].title,
    projectBrief: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CompanyEnquiryInput, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<CompanyEnquiryInput | null>(null);

  const jumpToBriefForm = (categoryTitle?: string, mode: 'project' | 'team' = 'project') => {
    setEnquiryMode(mode);
    setSubmittedRecord(null);
    if (categoryTitle) {
      setFormState((prev) => ({ ...prev, category: categoryTitle }));
    }
    const target = document.getElementById('contact-us');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        companyInputRef.current?.focus();
      }, 350);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCompanyEnquiry(formState);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedRecord(formState);
  };

  return (
    <main>
      {/* B. B2B Hero Section */}
      <ReusableHero
        variant="company"
        breadcrumbLabel="For Companies"
        onBreadcrumbHome={() => onNavigate('teen')}
        eyebrow="Youth Talent & Brand Execution Platform · Ages 14–25"
        headline="Meet Your Next Generation Workforce."
        subheadline="Connect Your Business With India's Emerging Young Talent."
        description="Connect with India's emerging young talent through Funngro. Discover enthusiastic creators, researchers and digital contributors for your business projects and brand campaigns."
        primaryCtaLabel="Post a Project"
        onPrimaryCta={() => jumpToBriefForm(undefined, 'project')}
        secondaryCtaLabel="Talk to Our Team"
        onSecondaryCta={() => jumpToBriefForm(undefined, 'team')}
        footerMetaSlot={
          <div className="space-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>5,000+ Brand Partners</span>
              <span aria-hidden="true">·</span>
              <span>70 Lakh+ Young Indians</span>
              <span aria-hidden="true">·</span>
              <span>Action-Verified Deliverables</span>
            </div>
            <div>
              <a
                href="/teen"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('teen');
                }}
                className="inline-block font-semibold text-[#05884B] hover:underline dark:text-[#5FDD96]"
              >
                Are you a teen or student? Visit For Teens →
              </a>
            </div>
          </div>
        }
        visualSlot={
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            {/* Real Studio Photo */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700/80 dark:bg-slate-900">
              <img
                src="/src/assets/images/company_creators_studio_1795753752193.jpg"
                alt="Young Indian digital creators and brand marketers collaborating in a sunlit Mumbai studio"
                width={1280}
                height={720}
                referrerPolicy="no-referrer"
                className="aspect-video w-full object-cover"
              />
            </div>

            {/* Clean Business Campaign Dashboard Preview */}
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/95">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                <div>
                  <p className="text-xs font-medium text-[#05884B] dark:text-[#5FDD96]">
                    Illustrative Campaign Workspace
                  </p>
                  <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                    Fresh Perspectives · Smarter Execution
                  </p>
                </div>
                <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                  12+ Categories
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">UGC &amp; Reels</p>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-white">
                    Brief-Led Assets
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#05884B] dark:text-[#5FDD96]">
                    Approved pre-publish
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Consumer Insights
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-white">
                    Gen-Z Surveys
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#05884B] dark:text-[#5FDD96]">
                    City &amp; age cohorts
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Product QA</p>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-white">
                    Real Device Trials
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#05884B] dark:text-[#5FDD96]">
                    Structured bug logs
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        }
      />

      {/* Moving Brand Wall Marquee: The brand wall */}
      <BrandWallMarquee variant="company" />

      {/* Moving Press Marquee: We are Featured in */}
      <FeaturedInMarquee variant="company" />

      {/* C. Trust and Statistics Section */}
      <StatisticsStrip
        variant="company"
        heading="Helping Brands Connect With Young India."
        subheading="Access an opted-in nationwide community of young creators, researchers, and campus contributors."
        stats={COMPANY_STATS}
      />

      {/* D. Why Companies Choose Funngro */}
      <section
        id="why-funngro"
        aria-labelledby="why-company-heading"
        className="border-y border-slate-200 bg-[#F8FAFC] py-16 sm:py-24 dark:border-slate-800 dark:bg-[#081020]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              Why Funngro for Business
            </p>
            <h2
              id="why-company-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] text-balance sm:text-4xl dark:text-white"
            >
              Your Business Goals. Young India&apos;s Energy.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Reach isn&apos;t enough when you need real user actions, authentic product feedback, and youth-native creative execution.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_BENEFITS.map((benefit, idx) => {
              const Icon =
                idx === 0 ? Users : idx === 1 ? Zap : idx === 2 ? Layers : Target;
              return (
                <article
                  key={benefit.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1324]"
                >
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#07AB5F] dark:bg-[#07AB5F]/15 dark:text-[#5FDD96]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0F172A] dark:text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {benefit.description}
                    </p>
                  </div>
                  <p className="mt-6 font-mono-tabular text-xs font-medium text-slate-400">
                    0{idx + 1} · Enterprise Ready
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. What Can Companies Get Done? */}
      <section
        id="project-categories"
        aria-labelledby="company-categories-heading"
        className="bg-white py-16 sm:py-24 dark:bg-[#050B16]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
                Service Categories
              </p>
              <h2
                id="company-categories-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] text-balance sm:text-4xl dark:text-white"
              >
                Talent for Every Digital Challenge.
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
              Choose a project category to pre-fill your campaign brief and connect with matching young contributors.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY_CATEGORIES.map((category, idx) => (
              <article
                key={category.id}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-[#07AB5F]/50 dark:border-slate-800 dark:bg-[#0B1324] dark:hover:border-[#5FDD96]/40 ${
                  idx === 0
                    ? 'sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#F8FAFC] to-[#F2FBF6] dark:from-[#0B1324] dark:to-[#0C1E1C]'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#07AB5F] dark:bg-[#07AB5F]/15 dark:text-[#5FDD96]">
                      <CategoryIcon name={category.iconName} className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tabular text-xs font-medium text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#0F172A] dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {category.shortDesc}
                  </p>
                  <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Deliverable: {category.sampleDeliverable}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => jumpToBriefForm(category.title, 'project')}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#05884B] hover:text-[#046C3B] focus-visible:outline-2 focus-visible:outline-[#07AB5F] cursor-pointer dark:text-[#5FDD96] dark:hover:text-[#86EFAC]"
                  >
                    <span>Get Started with {category.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. How It Works (4-step B2B process) */}
      <section
        id="how-it-works"
        aria-labelledby="how-works-company"
        className="border-y border-slate-200 bg-[#F8FAFC] py-16 sm:py-24 dark:border-slate-800 dark:bg-[#081020]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              Campaign Workflow
            </p>
            <h2
              id="how-works-company"
              className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] text-balance sm:text-4xl dark:text-white"
            >
              From Project Brief to Completed Work.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              A structured workflow built around clear briefs, transparent submission review, and managed contributor payouts.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COMPANY_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1324]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-lg font-bold text-[#07AB5F] dark:text-[#5FDD96]">
                    {item.step}
                  </span>
                  <FileCheck2 className="h-5 w-5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F172A] dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* G. Use Cases (#solutions) */}
      <section
        id="solutions"
        aria-labelledby="use-cases-heading"
        className="bg-white py-16 text-[#0F172A] sm:py-24 dark:bg-[#050B16] dark:text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              Business Solutions
            </p>
            <h2
              id="use-cases-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] text-balance sm:text-4xl dark:text-white"
            >
              How Businesses Can Work With Funngro.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {COMPANY_USE_CASES.map((uc) => (
              <article
                key={uc.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 dark:border-slate-800 dark:bg-[#0B1324]"
              >
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
                    {uc.audience}
                  </p>
                  <h3 className="mt-3 text-xl font-bold text-[#0F172A] dark:text-white">
                    {uc.headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {uc.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-200">
                    {uc.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#07AB5F] dark:text-[#5FDD96]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => jumpToBriefForm(undefined, 'project')}
                    className="inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#05884B] hover:underline cursor-pointer dark:text-[#5FDD96]"
                  >
                    <span>Explore {uc.audience} Briefs</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* H. Trusted Brands & Credibility */}
      <section
        aria-labelledby="trusted-brands-heading"
        className="border-y border-slate-200 bg-[#F8FAFC] py-16 sm:py-24 dark:border-slate-800 dark:bg-[#081020]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
                Trusted Ecosystem
              </p>
              <h2
                id="trusted-brands-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] text-balance sm:text-4xl dark:text-white"
              >
                Building Connections Between Brands and Young India.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                From major financial institutions and research firms to high-growth consumer startups, 5,000+ brands have collaborated with Funngro&apos;s youth network.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1324]">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#07AB5F] dark:text-[#5FDD96]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                      Shark Tank India Season 2 &amp; SucSEED Backed
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Recognized nationally on Shark Tank India S2 with investment support from Amit Jain and institutional backing from SucSEED Indovation.
                    </p>
                    <button
                      type="button"
                      onClick={onOpenSharkTank}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#05884B] hover:underline cursor-pointer dark:text-[#5FDD96]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>View Shark Tank India Details</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Partner Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:col-span-7">
              {VERIFIED_PARTNER_BRANDS.map((brand) => (
                <div
                  key={brand.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0B1324]"
                >
                  <span className="font-mono-tabular text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {brand.sector}
                  </span>
                  <p className="mt-3 font-display text-lg font-bold tracking-tight text-[#0F172A] dark:text-white">
                    {brand.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* I. Testimonials & Case Studies */}
      <section
        aria-labelledby="outcomes-heading"
        className="bg-white py-16 sm:py-24 dark:bg-[#050B16]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              Verified Representative Outcomes
            </p>
            <h2
              id="outcomes-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] text-balance sm:text-4xl dark:text-white"
            >
              Real Projects. Meaningful Outcomes.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {REPRESENTATIVE_OUTCOMES.disclosure}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REPRESENTATIVE_OUTCOMES.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#0B1324]"
              >
                <p className="font-mono-tabular text-3xl font-bold text-[#07AB5F] sm:text-4xl dark:text-[#5FDD96]">
                  {metric.value}
                </p>
                <p className="mt-2 text-base font-bold text-[#0F172A] dark:text-white">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {metric.comparison}
                </p>
              </div>
            ))}
          </div>

          {/* Transparent Placeholder for Future Published Client Case Studies */}
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-6 sm:p-8 dark:border-slate-700 dark:bg-[#0B1324]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F172A] shadow-2xs dark:bg-slate-800 dark:text-white">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Future Case Studies · NDA-Protected Partner Archive
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#0F172A] dark:text-white">
                    Want Campaign Benchmarks Relevant to Your Industry?
                  </h3>
                  <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                    Because many enterprise briefs run under non-disclosure agreements, public partner case studies are published selectively. Request sector-specific campaign examples directly from our team.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => jumpToBriefForm(undefined, 'team')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
              >
                <span>Request Sector Brief</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* J. Business FAQ */}
      <FaqAccordion
        variant="company"
        sectionId="faqs"
        heading="Questions Businesses Ask Before Launching"
        subheading="Everything marketing, product, and brand teams need to know about running youth projects on Funngro."
        items={COMPANY_FAQS}
      />

      {/* Interactive Post a Project / Contact Our Team Section */}
      <section
        id="contact-us"
        aria-labelledby="project-brief-heading"
        className="border-y border-slate-200 bg-white py-16 sm:py-24 dark:border-slate-800 dark:bg-[#050B16]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
                Start a Conversation
              </p>
              <h2
                id="project-brief-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] text-balance sm:text-4xl dark:text-white"
              >
                Share Your Project Brief or Talk to Our Team.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Tell us about your audience, campaign goals, and preferred category. Our team reviews every enquiry and responds with cohort recommendations.
              </p>

              <div className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-slate-800 dark:bg-[#0B1324]">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#07AB5F] dark:text-[#5FDD96]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                      Direct Business Desk
                    </p>
                    <a
                      href={`mailto:${FUNNGRO_LINKS.companyEmail}`}
                      className="mt-0.5 inline-block text-sm font-semibold text-[#05884B] hover:underline dark:text-[#5FDD96]"
                    >
                      {FUNNGRO_LINKS.companyEmail}
                    </a>
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <p className="font-semibold text-[#0F172A] dark:text-white">
                    {FUNNGRO_ORGANIZATION.legalName}
                  </p>
                  <p className="mt-1">{FUNNGRO_ORGANIZATION.address}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0B1324]">
                {/* Mode Toggle */}
                <div className="mb-6 flex items-center gap-2 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-900">
                  <button
                    type="button"
                    onClick={() => {
                      setEnquiryMode('project');
                      setSubmittedRecord(null);
                    }}
                    className={`flex-1 min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      enquiryMode === 'project'
                        ? 'bg-white text-[#0F172A] shadow-xs dark:bg-[#131F36] dark:text-white'
                        : 'text-slate-600 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    Post a Project
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEnquiryMode('team');
                      setSubmittedRecord(null);
                    }}
                    className={`flex-1 min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                      enquiryMode === 'team'
                        ? 'bg-white text-[#0F172A] shadow-xs dark:bg-[#131F36] dark:text-white'
                        : 'text-slate-600 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    Talk to Our Team
                  </button>
                </div>

                {submittedRecord ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-emerald-200 bg-white p-6 dark:border-emerald-500/30 dark:bg-[#071210]"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#07AB5F] dark:bg-[#07AB5F]/15 dark:text-[#5FDD96]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#0F172A] dark:text-white">
                      Project Brief Prepared for {submittedRecord.companyName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Thank you, {submittedRecord.contactName}. Your enquiry for{' '}
                      <strong>{submittedRecord.category}</strong> is ready. Send it directly to our partnerships desk or revise your details below.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={`mailto:${FUNNGRO_LINKS.companyEmail}?subject=${encodeURIComponent(
                          `Funngro ${enquiryMode === 'project' ? 'Project Brief' : 'Partnership Enquiry'} — ${submittedRecord.companyName}`,
                        )}&body=${encodeURIComponent(
                          `Company: ${submittedRecord.companyName}\nContact: ${submittedRecord.contactName}\nEmail: ${submittedRecord.workEmail}\nPhone: ${submittedRecord.phone || 'Not provided'}\nCategory: ${submittedRecord.category}\n\nBrief:\n${submittedRecord.projectBrief}`,
                        )}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#07AB5F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059451]"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Send via Email ({FUNNGRO_LINKS.companyEmail})</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedRecord(null)}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                      >
                        Edit or Submit Another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="company-name"
                          className="block text-sm font-semibold text-[#0F172A] dark:text-slate-200"
                        >
                          Company or Brand Name
                        </label>
                        <input
                          ref={companyInputRef}
                          id="company-name"
                          type="text"
                          value={formState.companyName}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, companyName: e.target.value }))
                          }
                          placeholder="e.g., Acme Consumer Labs"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#07AB5F] focus:outline-none dark:border-slate-700 dark:bg-[#060C18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#5FDD96]"
                        />
                        {errors.companyName && (
                          <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                            {errors.companyName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#0F172A] dark:text-slate-200"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formState.contactName}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, contactName: e.target.value }))
                          }
                          placeholder="Full name"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#07AB5F] focus:outline-none dark:border-slate-700 dark:bg-[#060C18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#5FDD96]"
                        />
                        {errors.contactName && (
                          <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                            {errors.contactName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="work-email"
                          className="block text-sm font-semibold text-[#0F172A] dark:text-slate-200"
                        >
                          Work Email
                        </label>
                        <input
                          id="work-email"
                          type="email"
                          value={formState.workEmail}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, workEmail: e.target.value }))
                          }
                          placeholder="name@company.com"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#07AB5F] focus:outline-none dark:border-slate-700 dark:bg-[#060C18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#5FDD96]"
                        />
                        {errors.workEmail && (
                          <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                            {errors.workEmail}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone-number"
                          className="block text-sm font-semibold text-[#0F172A] dark:text-slate-200"
                        >
                          Phone Number (Optional)
                        </label>
                        <input
                          id="phone-number"
                          type="tel"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+91 98XXXXXXXX"
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#07AB5F] focus:outline-none dark:border-slate-700 dark:bg-[#060C18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#5FDD96]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="project-category"
                        className="block text-sm font-semibold text-[#0F172A] dark:text-slate-200"
                      >
                        Project Category
                      </label>
                      <select
                        id="project-category"
                        value={formState.category}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, category: e.target.value }))
                        }
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#07AB5F] focus:outline-none dark:border-slate-700 dark:bg-[#060C18] dark:text-white dark:focus:border-[#5FDD96]"
                      >
                        {COMPANY_CATEGORIES.map((cat) => (
                          <option key={cat.id} value={cat.title}>
                            {cat.title}
                          </option>
                        ))}
                      </select>
                      {errors.category && (
                        <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.category}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="project-brief"
                        className="block text-sm font-semibold text-[#0F172A] dark:text-slate-200"
                      >
                        {enquiryMode === 'project'
                          ? 'Project Requirements & Goals'
                          : 'How Can Our Team Help?'}
                      </label>
                      <textarea
                        id="project-brief"
                        rows={4}
                        value={formState.projectBrief}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, projectBrief: e.target.value }))
                        }
                        placeholder="Share target age/city mix, deliverables, and approximate timeline..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#07AB5F] focus:outline-none dark:border-slate-700 dark:bg-[#060C18] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#5FDD96]"
                      />
                      {errors.projectBrief && (
                        <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.projectBrief}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#07AB5F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#059451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer sm:text-base"
                    >
                      <span>
                        {enquiryMode === 'project' ? 'Submit Project Brief' : 'Request Team Callback'}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* K. Final Conversion Section */}
      <CtaBanner
        variant="company"
        headline="Your Next Great Idea Deserves Great Talent."
        description="Discover a new way to collaborate with India's emerging young talent. Bring your next project to Funngro."
        onPrimaryAction={() => jumpToBriefForm(undefined, 'project')}
        onSecondaryAction={() => jumpToBriefForm(undefined, 'team')}
      />
    </main>
  );
};
