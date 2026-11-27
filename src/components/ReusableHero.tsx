import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ReusableHeroProps {
  id?: string;
  eyebrow: string;
  headline: string;
  subheadline?: string;
  description: string;
  primaryCtaLabel: string;
  onPrimaryCta: () => void;
  secondaryCtaLabel: string;
  onSecondaryCta: () => void;
  variant?: 'teen' | 'company';
  breadcrumbLabel: string;
  onBreadcrumbHome?: () => void;
  visualSlot: React.ReactNode;
  footerMetaSlot?: React.ReactNode;
}

export const ReusableHero: React.FC<ReusableHeroProps> = ({
  id = 'top',
  eyebrow,
  headline,
  subheadline,
  description,
  primaryCtaLabel,
  onPrimaryCta,
  secondaryCtaLabel,
  onSecondaryCta,
  variant = 'teen',
  breadcrumbLabel,
  onBreadcrumbHome,
  visualSlot,
  footerMetaSlot,
}) => {
  const isTeen = variant === 'teen';

  return (
    <section
      id={id}
      className={`relative overflow-hidden py-12 sm:py-16 lg:py-20 ${
        isTeen
          ? 'bg-gradient-to-b from-[#F2FBF6] via-white to-white text-[#0B1310] dark:from-[#0A1A11] dark:via-[#060D09] dark:to-[#060D09] dark:text-white'
          : 'bg-gradient-to-b from-[#F8FAFC] via-white to-white text-[#0F172A] dark:from-[#050B16] dark:via-[#050B16] dark:to-[#050B16] dark:text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium">
          <a
            href="/teen"
            onClick={(e) => {
              if (onBreadcrumbHome) {
                e.preventDefault();
                onBreadcrumbHome();
              }
            }}
            className="text-slate-600 transition-colors hover:text-[#0B1310] hover:underline dark:text-slate-400 dark:hover:text-white"
          >
            Funngro
          </a>
          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
            /
          </span>
          <span className="font-semibold text-[#05884B] dark:text-[#5FDD96]">
            {breadcrumbLabel}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              {eyebrow}
            </p>

            <h1
              className={`mt-3 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08] ${
                isTeen ? 'text-[#0B1310] dark:text-white' : 'text-[#0F172A] dark:text-white'
              }`}
            >
              {headline}
            </h1>

            {subheadline && (
              <p
                className={`mt-3 text-lg font-semibold tracking-tight sm:text-xl ${
                  isTeen
                    ? 'text-[#6D28D9] dark:text-[#C4B5FD]'
                    : 'text-[#05884B] dark:text-[#5FDD96]'
                }`}
              >
                {subheadline}
              </p>
            )}

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#07AB5F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#059451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer sm:text-base"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onSecondaryCta}
                className={`inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border px-6 py-3 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer sm:text-base ${
                  isTeen
                    ? 'border-slate-300 bg-white text-[#0B1310] hover:bg-slate-50 dark:border-emerald-500/25 dark:bg-white/5 dark:text-white dark:hover:bg-white/10'
                    : 'border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800'
                }`}
              >
                <span>{secondaryCtaLabel}</span>
              </button>
            </div>

            {footerMetaSlot && <div className="mt-7">{footerMetaSlot}</div>}
          </div>

          {/* Right Visual Column */}
          <div className="lg:col-span-6">{visualSlot}</div>
        </div>
      </div>
    </section>
  );
};
