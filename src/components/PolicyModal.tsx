import React, { useEffect, useRef } from 'react';
import { ExternalLink, ShieldCheck, Smartphone, X } from 'lucide-react';
import { FUNNGRO_LINKS, FUNNGRO_ORGANIZATION } from '../data/funngroData';

export type ModalType = 'download' | 'shark-tank' | 'privacy' | 'terms' | null;

interface PolicyModalProps {
  modal: ModalType;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ modal, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!modal) return;
    closeBtnRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal, onClose]);

  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-[#0B1310] shadow-xl sm:p-8 dark:border-white/15 dark:bg-[#0B1610] dark:text-white">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-[#07AB5F] cursor-pointer dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {modal === 'download' && (
          <div>
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-[#07AB5F] dark:bg-[#07AB5F]/15 dark:text-[#5FDD96]">
              <Smartphone className="h-6 w-6" aria-hidden="true" />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={FUNNGRO_LINKS.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-xl bg-[#07AB5F] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#059451]"
              >
                <span>Google Play</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={FUNNGRO_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#0B1310] transition-colors hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
              >
                <span>App Store</span>
                <ExternalLink className="h-4 w-4 text-slate-600 dark:text-slate-300" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Official publisher: {FUNNGRO_ORGANIZATION.legalName} · Rated ★ 4.2 on Play Store
            </p>
          </div>
        )}

        {modal === 'shark-tank' && (
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#05884B] dark:text-[#5FDD96]">
              Shark Tank India · Season 2
            </p>
            <h2 id="modal-heading" className="mt-2 text-2xl font-bold text-[#0B1310] dark:text-white">
              Funngro on Shark Tank India
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {FUNNGRO_ORGANIZATION.sharkTankSummary}
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-white/10 dark:bg-white/5">
              {FUNNGRO_ORGANIZATION.sharkTankMilestones.map((m) => (
                <div key={m.label}>
                  <p className="font-mono-tabular text-sm font-bold text-[#07AB5F] dark:text-[#5FDD96]">
                    {m.after}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300">{m.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={FUNNGRO_LINKS.sharkTankSearch}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#07AB5F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059451]"
              >
                <span>Watch Pitch on YouTube</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={FUNNGRO_LINKS.youtubeChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0B1310] hover:bg-slate-50 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
              >
                <span>Funngro Official Channel</span>
                <ExternalLink className="h-4 w-4 text-slate-600 dark:text-slate-300" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {modal === 'privacy' && (
          <div>
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#07AB5F] dark:bg-[#07AB5F]/15 dark:text-[#5FDD96]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 id="modal-heading" className="mt-4 text-2xl font-bold text-[#0B1310] dark:text-white">
              Privacy &amp; Data Protection Summary
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                Funngro is operated by <strong>{FUNNGRO_ORGANIZATION.legalName}</strong> (Mumbai, India) in alignment with applicable Indian data protection standards.
              </p>
              <p>
                Personal details collected during app registration or business enquiries are used solely for project matching, submission verification, UPI/bank payouts, and partner communications.
              </p>
              <p>
                For privacy or trust inquiries, write to{' '}
                <a
                  href={`mailto:${FUNNGRO_LINKS.teenEmail}`}
                  className="font-semibold text-[#05884B] underline dark:text-[#5FDD96]"
                >
                  {FUNNGRO_LINKS.teenEmail}
                </a>{' '}
                or{' '}
                <a
                  href={`mailto:${FUNNGRO_LINKS.companyEmail}`}
                  className="font-semibold text-[#05884B] underline dark:text-[#5FDD96]"
                >
                  {FUNNGRO_LINKS.companyEmail}
                </a>
                .
              </p>
            </div>
          </div>
        )}

        {modal === 'terms' && (
          <div>
            <h2 id="modal-heading" className="text-2xl font-bold text-[#0B1310] dark:text-white">
              Terms &amp; Platform Guidelines
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                <strong>Eligibility:</strong> Brand projects on Funngro are open to Indian youth aged 14–25. Users under 14 may only access parent-guided tasks or household chores assigned by a guardian.
              </p>
              <p>
                <strong>Zero Investment Policy:</strong> Funngro never charges teenagers or students a registration fee to apply for brand projects.
              </p>
              <p>
                <strong>Company Briefs &amp; Approvals:</strong> Partner companies provide clear deliverables and approve completed submissions prior to payout release.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
