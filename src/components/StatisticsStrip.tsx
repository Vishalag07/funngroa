import React, { useEffect, useRef, useState } from 'react';
import type { PlatformStat } from '../data/funngroData';
import { formatAnimatedStat } from '../utils/seoAndForms';

interface StatisticsStripProps {
  heading: string;
  subheading?: string;
  stats: PlatformStat[];
  variant?: 'teen' | 'company';
}

export const StatisticsStrip: React.FC<StatisticsStripProps> = ({
  heading,
  subheading,
  stats,
  variant = 'teen',
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(1);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setProgress(1);
      hasAnimatedRef.current = true;
      return;
    }

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setProgress(1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const start = performance.now();
          const duration = 650;
          const step = (now: number) => {
            const elapsed = now - start;
            const raw = Math.min(1, elapsed / duration);
            const eased = 0.5 + 0.5 * (1 - Math.pow(1 - raw, 3));
            setProgress(eased);
            if (raw < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isTeen = variant === 'teen';

  return (
    <section
      ref={sectionRef}
      aria-labelledby={`stats-heading-${variant}`}
      className={`py-14 sm:py-16 ${
        isTeen
          ? 'bg-white text-[#0B1310] dark:bg-[#060D09] dark:text-white'
          : 'bg-white text-[#0F172A] dark:bg-[#050B16] dark:text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              Verified Platform Scale
            </p>
            <h2
              id={`stats-heading-${variant}`}
              className={`mt-2 text-2xl font-bold tracking-tight text-balance sm:text-3xl ${
                isTeen ? 'text-[#0B1310] dark:text-white' : 'text-[#0F172A] dark:text-white'
              }`}
            >
              {heading}
            </h2>
          </div>
          {subheading && (
            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {subheading}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className={`rounded-2xl border p-6 transition-colors ${
                isTeen
                  ? 'border-slate-200 bg-[#FAFDFB] dark:border-white/10 dark:bg-[#0C1811]'
                  : 'border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-[#0B1324]'
              }`}
            >
              <p className="font-mono-tabular text-3xl font-bold tracking-tight text-[#07AB5F] sm:text-4xl dark:text-[#5FDD96]">
                {formatAnimatedStat(stat.target, progress, stat.suffix)}
              </p>
              <p
                className={`mt-2 text-base font-semibold ${
                  isTeen ? 'text-[#0B1310] dark:text-white' : 'text-[#0F172A] dark:text-white'
                }`}
              >
                {stat.label}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {stat.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
