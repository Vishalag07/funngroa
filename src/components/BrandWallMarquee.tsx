import React from 'react';
import { BRAND_WALL_ROWS, type PartnerBrand } from '../data/funngroData';

interface BrandWallMarqueeProps {
  variant?: 'teen' | 'company';
}

const BrandWallRowTrack: React.FC<{
  brands: PartnerBrand[];
  variant: 'teen' | 'company';
  rowIndex: number;
  duplicate?: boolean;
}> = ({ brands, variant, rowIndex, duplicate = false }) => {
  const isTeen = variant === 'teen';

  return (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex shrink-0 items-center gap-4 pr-4 sm:gap-5 sm:pr-5"
    >
      {brands.map((brand, idx) => (
        <li key={`${duplicate ? 'dup-' : ''}r${rowIndex}-${idx}-${brand.name}`} className="shrink-0">
          <div
            className={`inline-flex items-center gap-3.5 rounded-full border px-5 py-2.5 transition-colors duration-200 sm:px-6 sm:py-3 ${
              isTeen
                ? 'border-emerald-950/12 bg-[#F4FBF7] hover:border-[#07AB5F]/45 dark:border-emerald-400/15 dark:bg-[#0A160F] dark:hover:border-[#5FDD96]/40'
                : 'border-slate-200 bg-[#F8FAFC] hover:border-[#07AB5F]/45 dark:border-slate-700/80 dark:bg-[#0B1324] dark:hover:border-[#5FDD96]/40'
            }`}
          >
            <span className="font-mono-tabular whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              {brand.sector}
            </span>
            <span
              aria-hidden="true"
              className="h-4 w-px shrink-0 bg-slate-300 dark:bg-white/15"
            />
            <span
              className={`font-serif whitespace-nowrap text-base italic tracking-normal sm:text-lg ${
                isTeen ? 'text-[#0B1310] dark:text-slate-100' : 'text-[#0F172A] dark:text-slate-100'
              }`}
            >
              {brand.name}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
};

export const BrandWallMarquee: React.FC<BrandWallMarqueeProps> = ({ variant = 'teen' }) => {
  const isTeen = variant === 'teen';
  const [rowOne, rowTwo] = BRAND_WALL_ROWS;

  return (
    <section
      aria-labelledby={`brand-wall-heading-${variant}`}
      className={`border-t py-14 sm:py-16 ${
        isTeen
          ? 'border-slate-200 bg-white text-[#0B1310] dark:border-white/10 dark:bg-[#060D09] dark:text-white'
          : 'border-slate-200 bg-white text-[#0F172A] dark:border-slate-800 dark:bg-[#050B16] dark:text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono-tabular text-xs font-semibold tracking-[0.16em] text-[#05884B] dark:text-[#5FDD96]">
            · The brand wall ·
          </p>
          <h2
            id={`brand-wall-heading-${variant}`}
            className={`mt-2.5 text-3xl font-bold tracking-tight text-balance sm:text-4xl ${
              isTeen ? 'text-[#0B1310] dark:text-white' : 'text-[#0F172A] dark:text-white'
            }`}
          >
            Real brands.
            <br />
            Real rupees. Every day.
          </h2>
        </div>

        {/* Two staggered horizontal marquee tracks emerging from right and fading into left */}
        <div className="marquee-group relative mt-10 space-y-4 overflow-hidden py-1 sm:space-y-5">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-36 bg-gradient-to-r to-transparent ${
              isTeen ? 'from-white dark:from-[#060D09]' : 'from-white dark:from-[#050B16]'
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-36 bg-gradient-to-l to-transparent ${
              isTeen ? 'from-white dark:from-[#060D09]' : 'from-white dark:from-[#050B16]'
            }`}
          />

          <div
            className="animate-funngro-marquee"
            data-testid={`brand-wall-row1-${variant}`}
          >
            <BrandWallRowTrack brands={rowOne} variant={variant} rowIndex={1} />
            <BrandWallRowTrack brands={rowOne} variant={variant} rowIndex={1} duplicate />
          </div>

          <div
            className="animate-funngro-marquee-slow"
            data-testid={`brand-wall-row2-${variant}`}
          >
            <BrandWallRowTrack brands={rowTwo} variant={variant} rowIndex={2} />
            <BrandWallRowTrack brands={rowTwo} variant={variant} rowIndex={2} duplicate />
          </div>
        </div>
      </div>
    </section>
  );
};
