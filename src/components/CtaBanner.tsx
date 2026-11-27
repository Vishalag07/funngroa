import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { FUNNGRO_LINKS } from '../data/funngroData';

interface CtaBannerProps {
  variant: 'teen' | 'company';
  headline: string;
  description: string;
  onPrimaryAction: () => void;
  onSecondaryAction?: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  variant,
  headline,
  description,
  onPrimaryAction,
  onSecondaryAction,
}) => {
  const isTeen = variant === 'teen';

  return (
    <section
      aria-labelledby={`cta-banner-${variant}`}
      className={`py-16 sm:py-24 ${
        isTeen ? 'bg-[#F4FBF7] dark:bg-[#0A150F]' : 'bg-[#F8FAFC] dark:bg-[#081020]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`relative overflow-hidden rounded-3xl border px-6 py-12 sm:px-12 sm:py-16 ${
            isTeen
              ? 'border-emerald-900/15 bg-[#06130A] text-white dark:border-emerald-500/20 dark:bg-[#0B1911]'
              : 'border-slate-200 bg-gradient-to-br from-[#F8FAFC] via-white to-[#F2FBF6] text-[#0F172A] dark:border-slate-700/80 dark:from-[#0B1324] dark:via-[#0B1324] dark:to-[#0B1324] dark:text-white'
          }`}
        >
          <div className="mx-auto max-w-3xl text-center">
            <p
              className={`text-xs font-semibold tracking-wide ${
                isTeen ? 'text-[#5FDD96]' : 'text-[#05884B] dark:text-[#5FDD96]'
              }`}
            >
              {isTeen ? 'Get Started Free' : 'Start Your Next Campaign'}
            </p>
            <h2
              id={`cta-banner-${variant}`}
              className={`mt-3 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl lg:text-5xl ${
                isTeen ? 'text-white' : 'text-[#0F172A] dark:text-white'
              }`}
            >
              {headline}
            </h2>
            <p
              className={`mx-auto mt-4 max-w-xl text-base leading-relaxed sm:text-lg ${
                isTeen ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {description}
            </p>

            {isTeen ? (
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a
                  href={FUNNGRO_LINKS.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get it on Google Play"
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-left text-white transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5FDD96] sm:w-auto sm:min-w-[186px]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6 shrink-0 text-white"
                    aria-hidden="true"
                  >
                    <path d="M5.366 1.838L21.058 10.787c1.1.628 1.1 1.798 0 2.426L5.366 22.162C4.266 22.79 3 22.02 3 20.851V3.149C3 1.98 4.266 1.21 5.366 1.838Z" />
                    <path d="M3.61 1.814L17.204 15.411" />
                    <path d="M3.61 22.186L17.204 8.589" />
                  </svg>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[10px] font-medium uppercase tracking-wider text-slate-300">
                      Get it on
                    </span>
                    <span className="text-base font-bold tracking-tight text-white">
                      Google Play
                    </span>
                  </span>
                </a>
                <a
                  href={FUNNGRO_LINKS.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download on the App Store"
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-3 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-left text-white transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5FDD96] sm:w-auto sm:min-w-[186px]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-6 w-6 shrink-0 text-white"
                    aria-hidden="true"
                  >
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[10px] font-medium tracking-wide text-slate-300">
                      Download on the
                    </span>
                    <span className="text-base font-bold tracking-tight text-white">
                      App Store
                    </span>
                  </span>
                </a>
              </div>
            ) : (
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#07AB5F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#059451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer sm:w-auto sm:text-base"
                >
                  <span>Post a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onSecondaryAction}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer sm:w-auto sm:text-base dark:border-slate-700 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-[#07AB5F] dark:text-[#5FDD96]" aria-hidden="true" />
                  <span>Contact Our Team</span>
                </button>
              </div>
            )}

            {!isTeen && (
              <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
                Direct team contact: hello@funngro.com · Backed by Amit Jain & SucSEED Indovation
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
