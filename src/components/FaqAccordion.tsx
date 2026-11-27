import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/funngroData';

interface FaqAccordionProps {
  heading: string;
  subheading: string;
  items: FaqItem[];
  variant?: 'teen' | 'company';
  sectionId?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  heading,
  subheading,
  items,
  variant = 'teen',
  sectionId = 'faqs',
}) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const isTeen = variant === 'teen';

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className={`py-16 sm:py-24 ${
        isTeen
          ? 'bg-white dark:bg-[#060D09]'
          : 'border-t border-slate-200 bg-[#F8FAFC] dark:border-slate-800 dark:bg-[#081020]'
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
            Frequently Asked Questions
          </p>
          <h2
            id={`${sectionId}-heading`}
            className="mt-2 text-3xl font-bold tracking-tight text-[#0B1310] text-balance sm:text-4xl dark:text-white"
          >
            {heading}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
            {subheading}
          </p>
        </div>

        <div
          className={`divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white ${
            isTeen
              ? 'dark:divide-white/10 dark:border-white/10 dark:bg-[#0C1811]'
              : 'dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0B1324]'
          }`}
        >
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${variant}-${item.id}`;
            const buttonId = `faq-btn-${variant}-${item.id}`;

            return (
              <div key={item.id} className="px-5 sm:px-7">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#0B1310] transition-colors hover:text-[#05884B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer sm:text-lg dark:text-white dark:hover:text-[#5FDD96]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-400 ${
                        isOpen ? 'rotate-180 text-[#07AB5F] dark:text-[#5FDD96]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
