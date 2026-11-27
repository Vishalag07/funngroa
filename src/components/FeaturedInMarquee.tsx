import React from 'react';
import { FEATURED_IN_PUBLICATIONS, type FeaturedPublication } from '../data/funngroData';

interface FeaturedInMarqueeProps {
  variant?: 'teen' | 'company';
}

const PublicationMark: React.FC<{ publication: FeaturedPublication }> = ({ publication }) => {
  switch (publication.id) {
    case 'times-of-india':
      return (
        <div className="flex flex-col items-center justify-center rounded-sm bg-[#7F1D36] px-3 py-1.5 text-center shadow-2xs">
          <span className="font-serif text-[10px] font-bold leading-tight tracking-wider text-white sm:text-[11px]">
            THE TIMES
          </span>
          <span className="font-serif text-[10px] font-bold leading-tight tracking-wider text-white sm:text-[11px]">
            OF INDIA
          </span>
        </div>
      );

    case 'the-daily-brunch':
      return (
        <div className="flex flex-col items-center text-center">
          <div className="relative inline-flex items-center justify-center">
            <svg
              viewBox="0 0 20 20"
              className="absolute -top-2.5 right-6 h-4 w-4 text-[#EA6D8F]"
              fill="currentColor"
              aria-hidden="true"
            >
              <circle cx="10" cy="5.5" r="2.1" />
              <circle cx="14" cy="8.5" r="2.1" />
              <circle cx="12.5" cy="13" r="2.1" />
              <circle cx="7.5" cy="13" r="2.1" />
              <circle cx="6" cy="8.5" r="2.1" />
              <circle cx="10" cy="9.5" r="1.5" fill="#FDE047" />
            </svg>
            <span className="font-serif text-[10px] font-semibold tracking-wide text-slate-700 sm:text-[11px]">
              THE DAILY BRUNCH
            </span>
          </div>
          <span className="mt-0.5 text-[7px] tracking-tight text-slate-500">
            — Conversations That Inspire —
          </span>
        </div>
      );

    case 'entrackr':
      return (
        <div className="font-display text-sm font-extrabold tracking-tight sm:text-[15px]">
          <span className="text-[#0F172A]">EN</span>
          <span className="text-[#DC2626]">TRACKR</span>
        </div>
      );

    case 'business-news-week':
      return (
        <div className="flex flex-col items-center text-center font-display leading-none text-[#0F172A]">
          <span className="text-[13px] font-black tracking-tight sm:text-sm">BUSINESS</span>
          <span className="mt-0.5 text-[11px] font-extrabold tracking-wide sm:text-xs">
            NEWS WEEK
          </span>
        </div>
      );

    case 'fm-live':
      return (
        <div className="flex items-center gap-1.5">
          <div className="flex flex-col leading-none text-left">
            <div className="flex items-baseline gap-0.5">
              <span className="font-display text-sm font-black tracking-tight text-[#0F1E5A] sm:text-base">
                FM
              </span>
              <span className="font-display text-[10px] font-bold text-[#0F1E5A] sm:text-[11px]">
                Live.in
              </span>
            </div>
            <span className="mt-0.5 text-[7.5px] font-medium text-[#1D4ED8]">
              The Fact Maker
            </span>
          </div>
          <div className="grid grid-cols-2 gap-0.5" aria-hidden="true">
            <span className="h-2 w-2 bg-[#0F1E5A]" />
            <span className="h-2 w-2 bg-[#0284C7]" />
            <span className="h-2 w-2 bg-[#0284C7]" />
            <span className="h-2 w-2 bg-[#0F1E5A]" />
          </div>
        </div>
      );

    case 'ibs-intelligence':
      return (
        <div className="flex items-center gap-1.5">
          <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0 text-[#0284C7]" fill="none" aria-hidden="true">
            <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="14" cy="14" rx="10.5" ry="4.5" stroke="currentColor" strokeWidth="1.3" transform="rotate(-28 14 14)" />
            <ellipse cx="14" cy="14" rx="10.5" ry="4.5" stroke="currentColor" strokeWidth="1.3" transform="rotate(28 14 14)" />
            <ellipse cx="14" cy="14" rx="4.5" ry="10.5" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <div className="flex flex-col leading-none text-left">
            <div className="flex items-baseline gap-0.5">
              <span className="font-display text-xs font-extrabold tracking-tight text-[#0F172A]">
                IBS
              </span>
              <span className="text-[10px] font-medium text-slate-600">intelligence</span>
            </div>
            <span className="mt-0.5 text-[6.5px] font-medium text-slate-500">
              Global FinTech Perspectives
            </span>
          </div>
        </div>
      );
  }
};

const MarqueeTrack: React.FC<{
  publications: FeaturedPublication[];
  variant: 'teen' | 'company';
  duplicate?: boolean;
}> = ({ publications, variant, duplicate = false }) => {
  const isTeen = variant === 'teen';

  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10 ${
        duplicate ? 'marquee-duplicate-track' : ''
      }`}
    >
      {publications.map((pub) => (
        <li key={`${duplicate ? 'dup-' : ''}${pub.id}`} className="shrink-0">
          <div
            title={pub.name}
            aria-label={duplicate ? undefined : pub.name}
            className={`group flex h-28 w-28 sm:h-34 sm:w-34 items-center justify-center rounded-full border bg-white p-3.5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 ${
              isTeen
                ? 'border-emerald-950/10 hover:border-[#07AB5F]/50 dark:border-emerald-400/20 dark:bg-white/95 dark:shadow-lg dark:shadow-black/30'
                : 'border-slate-200 hover:border-[#07AB5F]/50 dark:border-slate-700/80 dark:bg-white/95 dark:shadow-lg dark:shadow-black/35'
            }`}
          >
            <PublicationMark publication={pub} />
          </div>
        </li>
      ))}
    </ul>
  );
};

export const FeaturedInMarquee: React.FC<FeaturedInMarqueeProps> = ({ variant = 'teen' }) => {
  const isTeen = variant === 'teen';

  return (
    <section
      aria-labelledby={`featured-in-heading-${variant}`}
      className={`border-y py-16 sm:py-20 ${
        isTeen
          ? 'border-emerald-950/10 bg-[#F4FBF7] text-[#0B1310] dark:border-white/10 dark:bg-[#0A150F] dark:text-white'
          : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] dark:border-slate-800 dark:bg-[#081020] dark:text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
            Press &amp; Media Coverage
          </p>
          <h2
            id={`featured-in-heading-${variant}`}
            className={`mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl ${
              isTeen ? 'text-[#0B1310] dark:text-white' : 'text-[#0F172A] dark:text-white'
            }`}
          >
            We are Featured in
          </h2>
        </div>

        {/* Continuous horizontal marquee emerging from right and fading into left */}
        <div className="marquee-group relative mt-10 overflow-hidden py-2">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-36 bg-gradient-to-r to-transparent ${
              isTeen
                ? 'from-[#F4FBF7] dark:from-[#0A150F]'
                : 'from-[#F8FAFC] dark:from-[#081020]'
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-36 bg-gradient-to-l to-transparent ${
              isTeen
                ? 'from-[#F4FBF7] dark:from-[#0A150F]'
                : 'from-[#F8FAFC] dark:from-[#081020]'
            }`}
          />

          <div
            className="animate-funngro-marquee"
            data-testid={`featured-marquee-track-${variant}`}
          >
            <MarqueeTrack publications={FEATURED_IN_PUBLICATIONS} variant={variant} />
            <MarqueeTrack publications={FEATURED_IN_PUBLICATIONS} variant={variant} duplicate />
          </div>
        </div>
      </div>
    </section>
  );
};
