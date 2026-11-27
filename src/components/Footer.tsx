import React from 'react';
import { FUNNGRO_LINKS, FUNNGRO_ORGANIZATION } from '../data/funngroData';
import type { PageRoute } from '../utils/seoAndForms';
import { FunngroLogo } from './FunngroLogo';

interface FooterProps {
  route: PageRoute;
  onNavigate: (target: PageRoute, hash?: string) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ route, onNavigate, onOpenLegal }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: PageRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(target, hash);
  };

  return (
    <footer className="border-t border-slate-800 bg-[#06130A] text-slate-300 dark:border-white/10 dark:bg-[#040A06]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href={`/${route}`}
              onClick={(e) => handleNav(e, route, '#top')}
              aria-label="Funngro home"
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5FDD96]"
            >
              <FunngroLogo className="h-8 w-auto" inverted />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Connecting young Indians aged 14–25 with real brands for project-based learning, digital execution, and financial independence.
            </p>
            <div className="mt-5 space-y-1 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">{FUNNGRO_ORGANIZATION.legalName}</p>
              <p>{FUNNGRO_ORGANIZATION.address}</p>
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-white">Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/teen"
                  onClick={(e) => handleNav(e, 'teen', '#top')}
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  For Teens
                </a>
              </li>
              <li>
                <a
                  href="/company"
                  onClick={(e) => handleNav(e, 'company', '#top')}
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  For Companies
                </a>
              </li>
              <li>
                <a
                  href="/teen#about-us"
                  onClick={(e) => handleNav(e, 'teen', '#about-us')}
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href={`/${route}#faqs`}
                  onClick={(e) => handleNav(e, route, '#faqs')}
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-white">Contact &amp; Legal</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${FUNNGRO_LINKS.teenEmail}`}
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  Teen Support: {FUNNGRO_LINKS.teenEmail}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${FUNNGRO_LINKS.companyEmail}`}
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  Business Desk: {FUNNGRO_LINKS.companyEmail}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-left hover:text-[#5FDD96] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-left hover:text-[#5FDD96] transition-colors cursor-pointer"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2">
            <h2 className="text-xs font-semibold tracking-wider text-white">Social</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={FUNNGRO_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={FUNNGRO_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={FUNNGRO_LINKS.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href={FUNNGRO_LINKS.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  X (Twitter)
                </a>
              </li>
              <li>
                <a
                  href={FUNNGRO_LINKS.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#5FDD96] transition-colors"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {FUNNGRO_ORGANIZATION.legalName} · Funngro · Made in India</p>
          <p>Shark Tank India Season 2 · Backed by Amit Jain &amp; SucSEED Indovation</p>
        </div>
      </div>
    </footer>
  );
};
