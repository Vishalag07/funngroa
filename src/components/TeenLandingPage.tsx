import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  IndianRupee,
  Play,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  FUNNGRO_LINKS,
  FUNNGRO_ORGANIZATION,
  TEEN_BENEFITS,
  TEEN_CATEGORIES,
  TEEN_FAQS,
  TEEN_STATS,
  TEEN_STEPS,
  TEEN_STORIES,
} from '../data/funngroData';
import { redirectToDeviceAppStore, type PageRoute } from '../utils/seoAndForms';
import { BrandWallMarquee } from './BrandWallMarquee';
import { CategoryIcon } from './CategoryIcon';
import { CtaBanner } from './CtaBanner';
import { FaqAccordion } from './FaqAccordion';
import { FeaturedInMarquee } from './FeaturedInMarquee';
import { ReusableHero } from './ReusableHero';
import { StatisticsStrip } from './StatisticsStrip';

interface TeenLandingPageProps {
  onNavigate: (target: PageRoute, hash?: string) => void;
  onOpenDownload: () => void;
  onOpenSharkTank: () => void;
}

const APP_SCREENS = [
  {
    id: 'home',
    tab: 'Home Screen',
    title: "Today's Brand Drops",
    caption: 'Browse curated starter and growth tasks tailored to your skills and profile.',
    balance: '₹2,450',
    cards: [
      { brand: 'Social Reel Brief', meta: 'Content Creation · Remote', payout: '₹450' },
      { brand: 'Gen-Z Payment Survey', meta: 'Research · 10 min', payout: '₹150' },
      { brand: 'App Usability Check', meta: 'Product Testing · Android/iOS', payout: '₹300' },
    ],
  },
  {
    id: 'projects',
    tab: 'Available Projects',
    title: 'Active Campaign Feed',
    caption: 'Filter live projects by category—from design and video editing to brand promotions.',
    balance: '12+ Categories',
    cards: [
      { brand: 'D2C Carousel Pack', meta: 'Graphic Design · Brief open', payout: '₹800' },
      { brand: 'Campus Ambassador Drive', meta: 'Campus · 2 weeks', payout: '₹1,200' },
      { brand: 'Unboxing Story Cut', meta: 'Video Editing · 30s Reel', payout: '₹600' },
    ],
  },
  {
    id: 'details',
    tab: 'Project Details',
    title: 'Clear Brief & Proof Rules',
    caption: 'Every opportunity states deliverables, guidelines, and review criteria upfront.',
    balance: 'Step-by-step',
    cards: [
      { brand: '1. Read Brand Guidelines', meta: 'Tone, format & deadlines', payout: 'Required' },
      { brand: '2. Submit Work Proof', meta: 'Upload link or creative file', payout: 'In-app' },
      { brand: '3. Brand Verification', meta: 'Reward credited on approval', payout: 'UPI Ready' },
    ],
  },
  {
    id: 'earnings',
    tab: 'Earnings Dashboard',
    title: 'Wallet & UPI Payouts',
    caption: 'Track approved rewards, Groscore milestones, and transfers to UPI or bank.',
    balance: '₹4,850',
    cards: [
      { brand: 'Completed Brand Brief', meta: 'Approved · UPI Transfer', payout: '+₹800' },
      { brand: 'Research Study Bonus', meta: 'Approved · UPI Transfer', payout: '+₹250' },
      { brand: 'Starter Task Milestone', meta: 'Approved · Bank Payout', payout: '+₹400' },
    ],
  },
] as const;

export const TeenLandingPage: React.FC<TeenLandingPageProps> = ({
  onNavigate,
  onOpenDownload,
  onOpenSharkTank,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(TEEN_CATEGORIES[0].id);
  const [activeAppScreen, setActiveAppScreen] = useState<string>(APP_SCREENS[0].id);

  const selectedCategory =
    TEEN_CATEGORIES.find((cat) => cat.id === selectedCategoryId) ?? TEEN_CATEGORIES[0];
  const currentScreen =
    APP_SCREENS.find((screen) => screen.id === activeAppScreen) ?? APP_SCREENS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main>
      {/* B. Hero Section */}
      <ReusableHero
        variant="teen"
        breadcrumbLabel="For Teens"
        eyebrow="For Young Indians Aged 14–25 · Earn & Learn"
        headline="Your Skills. Your Passion. Your First Paycheck."
        subheadline="Earn Money, Learn Skills and Grow With Funngro."
        description="Discover exciting projects from real companies, turn your interests into valuable skills, and start earning while you're still studying. Your journey towards independence starts with Funngro."
        primaryCtaLabel="Explore Opportunities"
        onPrimaryCta={() => scrollToSection('project-categories')}
        secondaryCtaLabel="Download App"
        onSecondaryCta={redirectToDeviceAppStore}
        footerMetaSlot={
          <div className="space-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>★ 4.2 Google Play</span>
              <span aria-hidden="true">·</span>
              <span>70 Lakh+ Young Indians</span>
              <span aria-hidden="true">·</span>
              <span>Free to join, zero investment</span>
            </div>
            <div>
              <a
                href="/company"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('company');
                }}
                className="inline-block font-semibold text-[#05884B] hover:underline dark:text-[#5FDD96]"
              >
                Hiring young talent? Visit For Companies →
              </a>
            </div>
          </div>
        }
        visualSlot={
          <div className="relative mx-auto max-w-md lg:max-w-lg">
            {/* Smartphone Mockup + Floating Cards */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl border border-emerald-950/10 bg-[#06130A] p-5 text-white shadow-xl sm:p-6 dark:border-emerald-500/20 dark:bg-[#0B1911]"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-slate-400">Funngro App Preview</p>
                  <p className="mt-0.5 text-base font-bold text-white">Teenlancer Workspace</p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-slate-400">Wallet Balance</p>
                  <p className="font-mono-tabular text-lg font-bold text-[#5FDD96]">₹3,420</p>
                </div>
              </div>

              {/* In-phone live opportunity cards */}
              <div className="mt-4 space-y-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#5FDD96]">Content Creation · Brand Brief</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Create a 30s Youth Fintech Reel
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Remote · Flexible study hours
                      </p>
                    </div>
                    <span className="font-mono-tabular shrink-0 text-sm font-bold text-white">
                      ₹500
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[#A78BFA]">Research &amp; Surveys</p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Gen-Z Consumer App Feedback
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        10 mins · Verified cohort study
                      </p>
                    </div>
                    <span className="font-mono-tabular shrink-0 text-sm font-bold text-white">
                      ₹180
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom payout milestone strip inside device */}
              <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#07AB5F]/15 px-4 py-3 text-xs">
                <span className="flex items-center gap-2 font-medium text-emerald-100">
                  <CheckCircle2 className="h-4 w-4 text-[#5FDD96]" aria-hidden="true" />
                  First payout via UPI / Bank
                </span>
                <span className="font-mono-tabular font-semibold text-[#5FDD96]">&lt; 24 hrs</span>
              </div>
            </motion.div>

            {/* Offset floating milestone card (non-overlapping on mobile, anchored cleanly on desktop) */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5">
              <div className="rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#0F1E16]">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Skill Growth</p>
                <p className="mt-1 text-sm font-bold text-[#0B1310] dark:text-white">Groscore &amp; Tiers</p>
                <p className="mt-0.5 text-xs text-[#05884B] dark:text-[#5FDD96]">Unlock higher brand briefs</p>
              </div>
              <div className="rounded-2xl border border-emerald-950/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#0F1E16]">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Zero Fees</p>
                <p className="mt-1 text-sm font-bold text-[#0B1310] dark:text-white">100% Free to Join</p>
                <p className="mt-0.5 text-xs text-[#6D28D9] dark:text-[#C4B5FD]">Real brands · 14–25 yrs</p>
              </div>
            </div>
          </div>
        }
      />

      {/* Moving Brand Wall Marquee: The brand wall */}
      <BrandWallMarquee variant="teen" />

      {/* Moving Press Marquee: We are Featured in */}
      <FeaturedInMarquee variant="teen" />

      {/* C. Social Proof Section */}
      <StatisticsStrip
        variant="teen"
        heading="Thousands of young Indians are already growing with Funngro."
        subheading="Real brand partnerships across fintech, D2C, edtech, and research—built for students and young creators."
        stats={TEEN_STATS}
      />

      {/* D. Why Choose Funngro? */}
      <section aria-labelledby="why-funngro-teen" className="border-t border-slate-200 bg-[#F7FBF9] py-16 sm:py-24 dark:border-white/10 dark:bg-[#0A150F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
                  Why Choose Funngro
                </p>
                <h2
                  id="why-funngro-teen"
                  className="mt-2 text-3xl font-bold tracking-tight text-[#0B1310] text-balance sm:text-4xl dark:text-white"
                >
                  More Than Just Earning. It&apos;s Your Future.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Starting early builds confidence that stays with you through college and into your career. Funngro pairs real-world deliverables with practical financial habits.
                </p>
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#0F1E16]">
                <img
                  src="/src/assets/images/teen_creator_sayyam_1795753752098.jpg"
                  alt="Indian student working on digital design projects on a laptop in a bright workspace"
                  width={800}
                  height={800}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-64 w-full object-cover sm:h-72"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {TEEN_BENEFITS.map((benefit, idx) => {
                const Icon =
                  idx === 0
                    ? IndianRupee
                    : idx === 1
                      ? TrendingUp
                      : idx === 2
                        ? Briefcase
                        : Compass;
                return (
                  <article
                    key={benefit.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#07AB5F]/40 dark:border-white/10 dark:bg-[#0C1811] dark:hover:border-[#5FDD96]/40"
                  >
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#07AB5F] dark:bg-[#07AB5F]/15 dark:text-[#5FDD96]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 text-xl font-bold text-[#0B1310] dark:text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                        {benefit.description}
                      </p>
                    </div>
                    <p className="mt-6 text-xs font-medium text-slate-500 dark:text-slate-400">
                      0{idx + 1} · Teenlancer Advantage
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* E. Explore Project Categories */}
      <section
        id="project-categories"
        aria-labelledby="categories-heading-teen"
        className="border-t border-slate-200 bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#060D09]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
                Project Categories
              </p>
              <h2
                id="categories-heading-teen"
                className="mt-2 text-3xl font-bold tracking-tight text-[#0B1310] text-balance sm:text-4xl dark:text-white"
              >
                Turn What You Love Into What You Earn.
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-300">
              Select a category below to see what skills you practice and sample project formats. Active openings depend on live brand campaigns inside the app.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 10 Category Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
              {TEEN_CATEGORIES.map((category) => {
                const isSelected = category.id === selectedCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategoryId(category.id)}
                    aria-pressed={isSelected}
                    className={`flex items-start gap-4 rounded-2xl border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#07AB5F] cursor-pointer ${
                      isSelected
                        ? 'border-[#07AB5F] bg-[#F4FBF7] shadow-sm dark:border-[#5FDD96] dark:bg-[#112419]'
                        : 'border-slate-200 bg-[#FAFDFB] hover:border-slate-300 hover:bg-white dark:border-white/10 dark:bg-[#0D1A13] dark:hover:border-white/20 dark:hover:bg-[#102118]'
                    }`}
                  >
                    <div
                      className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isSelected
                          ? 'bg-[#07AB5F] text-white'
                          : 'bg-emerald-50 text-[#07AB5F] dark:bg-[#07AB5F]/15 dark:text-[#5FDD96]'
                      }`}
                    >
                      <CategoryIcon name={category.iconName} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#0B1310] dark:text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {category.shortDesc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Category Detail Inspector */}
            <aside
              aria-live="polite"
              className="flex flex-col justify-between rounded-2xl border border-emerald-950/10 bg-[#06130A] p-6 text-white lg:col-span-4 lg:p-7 dark:border-emerald-500/20 dark:bg-[#08150E]"
            >
              <div>
                <p className="text-xs font-semibold text-[#5FDD96]">Category Explorer</p>
                <div className="mt-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#5FDD96]">
                  <CategoryIcon name={selectedCategory.iconName} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-2xl font-bold text-white">{selectedCategory.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {selectedCategory.shortDesc}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs font-semibold text-slate-400">Skills You Build</p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {selectedCategory.skills.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-5">
                  <p className="text-xs font-semibold text-slate-400">Example Deliverable</p>
                  <p className="mt-2 text-sm text-slate-200">{selectedCategory.sampleDeliverable}</p>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-xs leading-relaxed text-slate-400">
                  Project availability rotates based on partner brand requirements. Check live briefs inside the Funngro app.
                </p>
                <button
                  type="button"
                  onClick={redirectToDeviceAppStore}
                  className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#07AB5F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#059451] cursor-pointer"
                >
                  <span>Check Live Briefs in App</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* F. How Funngro Works (5-step Journey) */}
      <section id="how-it-works" aria-labelledby="how-works-teen" className="border-y border-slate-200 bg-[#F4FBF7] py-16 sm:py-24 dark:border-white/10 dark:bg-[#0A150F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              How It Works
            </p>
            <h2
              id="how-works-teen"
              className="mt-2 text-3xl font-bold tracking-tight text-[#0B1310] text-balance sm:text-4xl dark:text-white"
            >
              Five Clear Steps From Sign-Up to First Payout.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Start free with zero investment, build your Groscore through starter tasks, and withdraw approved earnings directly via UPI or bank transfer.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-5">
            {TEEN_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0C1811]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-sm font-bold text-[#07AB5F] dark:text-[#5FDD96]">
                    {item.step}
                  </span>
                  {idx < TEEN_STEPS.length - 1 && (
                    <span className="hidden text-slate-300 dark:text-slate-600 md:inline" aria-hidden="true">
                      →
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0B1310] dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* G. App Showcase */}
      <section
        aria-labelledby="app-showcase-heading"
        className="bg-white py-16 sm:py-24 dark:bg-[#060D09]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
                Product Experience
              </p>
              <h2
                id="app-showcase-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-[#0B1310] text-balance sm:text-4xl dark:text-white"
              >
                Everything You Need to Grow, Right at Your Fingertips.
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                Explore illustrative previews of how young earners discover campaigns, review requirements, and track UPI withdrawals in the Funngro app.
              </p>

              {/* Screen Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Funngro app screens"
                className="mt-8 grid grid-cols-2 gap-2 rounded-xl bg-emerald-950/5 p-1.5 sm:grid-cols-4 dark:bg-white/5"
              >
                {APP_SCREENS.map((screen) => {
                  const active = screen.id === currentScreen.id;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveAppScreen(screen.id)}
                      className={`min-h-[42px] whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                        active
                          ? 'bg-white text-[#0B1310] shadow-xs dark:bg-[#12261B] dark:text-white'
                          : 'text-slate-600 hover:text-[#0B1310] dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      {screen.tab}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-[#FAFDFB] p-6 dark:border-white/10 dark:bg-[#0D1A13]">
                <p className="text-xs font-medium text-[#05884B] dark:text-[#5FDD96]">
                  Illustrative App Preview · {currentScreen.tab}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#0B1310] dark:text-white">
                  {currentScreen.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {currentScreen.caption}
                </p>
              </div>
            </div>

            {/* Interactive Phone Mockup Gallery */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-sm rounded-[2rem] border-4 border-[#0B1310] bg-[#06130A] p-5 text-white shadow-xl dark:border-emerald-500/25 dark:bg-[#08150E]">
                <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-white/20" aria-hidden="true" />
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs text-slate-400">{currentScreen.tab}</p>
                    <p className="text-base font-bold text-white">{currentScreen.title}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#07AB5F]/20 px-3 py-1.5 font-mono-tabular text-xs font-semibold text-[#5FDD96]">
                    <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{currentScreen.balance}</span>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {currentScreen.cards.map((card) => (
                    <div
                      key={card.brand}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-white">{card.brand}</p>
                        <p className="mt-0.5 truncate text-xs text-slate-400">{card.meta}</p>
                      </div>
                      <span className="font-mono-tabular shrink-0 text-xs font-bold text-[#5FDD96]">
                        {card.payout}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-center text-[11px] text-slate-400">
                  Illustrative interface mockup · Live tasks vary inside Funngro
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Teenlancer Success Stories */}
      <section aria-labelledby="stories-heading" className="border-t border-slate-200 bg-[#F4FBF7] py-16 sm:py-24 dark:border-white/10 dark:bg-[#0A150F]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              Published Teenlancer Stories
            </p>
            <h2
              id="stories-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#0B1310] text-balance sm:text-4xl dark:text-white"
            >
              Real Young People. Real Experiences.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Verified journeys published by Funngro users across India—from first tasks to leading campus communities.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TEEN_STORIES.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0C1811]"
              >
                <div>
                  <div className="flex items-center gap-4">
                    {story.portraitUrl ? (
                      <img
                        src={story.portraitUrl}
                        alt={`Portrait of ${story.name} from ${story.location}`}
                        width={64}
                        height={64}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 shrink-0 rounded-full object-cover border border-slate-200 dark:border-white/15"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-display text-base font-bold text-[#05884B] dark:bg-[#07AB5F]/20 dark:text-[#5FDD96]"
                      >
                        {story.initials}
                      </div>
                    )}
                    <div>
                      <h3 className="text-base font-bold text-[#0B1310] dark:text-white">
                        {story.name}
                        {story.ageOrTag ? ` · ${story.ageOrTag}` : ''}
                      </h3>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {story.location}
                      </p>
                    </div>
                  </div>

                  <blockquote className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                </div>

                <p className="mt-6 border-t border-slate-200/80 pt-4 font-mono-tabular text-xs font-semibold text-[#05884B] dark:border-white/10 dark:text-[#5FDD96]">
                  {story.verifiedMetric}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* I. Shark Tank India Section (#about-us) */}
      <section
        id="about-us"
        aria-labelledby="shark-tank-heading"
        className="border-y border-slate-800 bg-[#06130A] py-16 text-white sm:py-24 dark:border-white/10 dark:bg-[#040A06]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#5FDD96]">
                National Recognition · About Funngro
              </p>
              <h2
                id="shark-tank-heading"
                className="mt-2 text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl"
              >
                From a Big Idea to Shark Tank India.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Funngro&apos;s mission to connect young talent with real-world opportunities received national recognition on Shark Tank India Season 2.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Founded by {FUNNGRO_ORGANIZATION.founders} ({FUNNGRO_ORGANIZATION.legalName}), Funngro secured support from Amit Jain (CarDekho) alongside Namita Thapar, followed by institutional investment from SucSEED Indovation.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-4 border-y border-white/10 py-5">
                {FUNNGRO_ORGANIZATION.sharkTankMilestones.map((m) => (
                  <div key={m.label}>
                    <p className="font-mono-tabular text-lg font-bold text-[#5FDD96] sm:text-xl">
                      {m.after}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900">
                <iframe
                  src={FUNNGRO_LINKS.sharkTankEmbed}
                  title="Funngro on Shark Tank India Season 2 pitch video preview"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="block aspect-video w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust note for Parents & Students */}
      <section className="bg-white pt-14 sm:pt-16 dark:bg-[#060D09]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-[#FAFDFB] p-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-[#0C1811]">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-[#07AB5F] dark:bg-[#07AB5F]/15 dark:text-[#5FDD96]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0B1310] dark:text-white">
                  Built with Transparency for Students &amp; Parents
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Brand projects are built for youth aged 14–25 with zero upfront fees. Users under 14 only access parent-guided tasks.
                </p>
              </div>
            </div>
            <Sparkles
              className="hidden h-5 w-5 shrink-0 text-[#6D28D9] sm:block dark:text-[#C4B5FD]"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* J. FAQ Section */}
      <FaqAccordion
        variant="teen"
        sectionId="faqs"
        heading="Questions Teens & Parents Ask Most"
        subheading="Clear answers about eligibility, project workflows, zero-fee access, and UPI payouts on Funngro."
        items={TEEN_FAQS}
      />

      {/* K. Final CTA */}
      <CtaBanner
        variant="teen"
        headline="Your First Opportunity Is Waiting."
        description="Start exploring real projects, develop your skills and take the first step towards financial independence."
        onPrimaryAction={onOpenDownload}
      />
    </main>
  );
};
