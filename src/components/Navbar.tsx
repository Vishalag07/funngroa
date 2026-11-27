import React, { useState } from 'react';
import { ArrowRight, Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { getAppStoreUrlForDevice, type PageRoute } from '../utils/seoAndForms';
import { getNextThemePreference, type ThemePreference } from '../utils/theme';
import { FunngroLogo } from './FunngroLogo';

interface NavbarProps {
  route: PageRoute;
  themePreference: ThemePreference;
  onChangeTheme: (theme: ThemePreference) => void;
  onNavigate: (target: PageRoute, hash?: string) => void;
  onPrimaryAction: () => void;
}

const THEME_META: Record<
  ThemePreference,
  {
    label: string;
    nextLabel: string;
    Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  }
> = {
  system: { label: 'System default', nextLabel: 'Light', Icon: Monitor },
  light: { label: 'Light', nextLabel: 'Dark', Icon: Sun },
  dark: { label: 'Dark', nextLabel: 'System default', Icon: Moon },
};

export const Navbar: React.FC<NavbarProps> = ({
  route,
  themePreference,
  onChangeTheme,
  onNavigate,
  onPrimaryAction,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isTeen = route === 'teen';

  const navItems: Array<{ label: string; routeTarget: PageRoute; hash?: string }> = isTeen
    ? [
        { label: 'For Teens', routeTarget: 'teen', hash: '#top' },
        { label: 'For Companies', routeTarget: 'company' },
        { label: 'How It Works', routeTarget: 'teen', hash: '#how-it-works' },
        { label: 'About Us', routeTarget: 'teen', hash: '#about-us' },
        { label: 'FAQs', routeTarget: 'teen', hash: '#faqs' },
      ]
    : [
        { label: 'Solutions', routeTarget: 'company', hash: '#solutions' },
        { label: 'How It Works', routeTarget: 'company', hash: '#how-it-works' },
        { label: 'Project Categories', routeTarget: 'company', hash: '#project-categories' },
        { label: 'Why Funngro', routeTarget: 'company', hash: '#why-funngro' },
        { label: 'For Teens', routeTarget: 'teen' },
        { label: 'Contact Us', routeTarget: 'company', hash: '#contact-us' },
      ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: PageRoute,
    hash?: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(target, hash);
  };

  const primaryLabel = isTeen ? 'Download App' : 'Post a Project';

  const handleDesktopPrimaryClick = () => {
    if (!isTeen) {
      onPrimaryAction();
      return;
    }
    const storeUrl = getAppStoreUrlForDevice(
      typeof navigator !== 'undefined' ? navigator.userAgent : '',
      typeof navigator !== 'undefined' ? navigator.maxTouchPoints ?? 0 : 0,
    );
    if (typeof window !== 'undefined' && window.self !== window.top) {
      const link = document.createElement('a');
      link.href = storeUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.click();
    } else if (typeof window !== 'undefined') {
      window.location.assign(storeUrl);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-200 ${
        isTeen
          ? 'bg-white/95 border-emerald-950/10 text-[#0B1310] dark:bg-[#07100B]/95 dark:border-emerald-500/15 dark:text-white'
          : 'bg-white/95 border-slate-200 text-[#0F172A] dark:bg-[#050B16]/95 dark:border-slate-800/90 dark:text-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 xl:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single clean Funngro logo */}
        <a
          href={isTeen ? '/teen' : '/company'}
          onClick={(e) => handleLinkClick(e, route, '#top')}
          className="flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07AB5F]"
          aria-label="Funngro home"
        >
          <FunngroLogo className="h-7 w-auto sm:h-8" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label={isTeen ? 'Teen navigation' : 'Company navigation'}
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {navItems.map((item) => {
            const isCurrentRoute = item.routeTarget === route && (!item.hash || item.hash === '#top');
            return (
              <a
                key={item.label}
                href={
                  item.hash && item.hash !== '#top'
                    ? `/${item.routeTarget}${item.hash}`
                    : `/${item.routeTarget}`
                }
                onClick={(e) => handleLinkClick(e, item.routeTarget, item.hash)}
                aria-current={isCurrentRoute ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 hover:underline underline-offset-4 decoration-[#07AB5F] decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#07AB5F] ${
                  isTeen
                    ? isCurrentRoute
                      ? 'text-[#05884B] font-semibold dark:text-[#5FDD96]'
                      : 'text-slate-600 hover:text-[#0B1310] dark:text-slate-300 dark:hover:text-white'
                    : isCurrentRoute
                      ? 'text-[#05884B] font-semibold dark:text-[#5FDD96]'
                      : 'text-slate-600 hover:text-[#0F172A] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single round theme toggle + Primary action + Mobile drawer toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {(() => {
            const { label, nextLabel, Icon } = THEME_META[themePreference];
            const nextTheme = getNextThemePreference(themePreference);
            return (
              <button
                type="button"
                onClick={() => onChangeTheme(nextTheme)}
                aria-label={`Theme: ${label} (click to switch to ${nextLabel})`}
                title={`Theme: ${label} — switch to ${nextLabel}`}
                data-theme-mode={themePreference}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer ${
                  isTeen
                    ? 'border-slate-200 bg-slate-100/90 text-[#0B1310] hover:border-[#07AB5F]/50 hover:bg-emerald-50 hover:text-[#07AB5F] dark:border-emerald-500/25 dark:bg-white/5 dark:text-[#5FDD96] dark:hover:bg-[#07AB5F]/15 dark:hover:text-white'
                    : 'border-slate-200 bg-slate-100/90 text-[#0F172A] hover:border-[#07AB5F]/50 hover:bg-emerald-50 hover:text-[#07AB5F] dark:border-slate-700 dark:bg-slate-800/90 dark:text-[#5FDD96] dark:hover:border-[#07AB5F]/60 dark:hover:bg-slate-700/80 dark:hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden={true} />
              </button>
            );
          })()}

          <button
            type="button"
            onClick={handleDesktopPrimaryClick}
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#07AB5F] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#059451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07AB5F] cursor-pointer ${
              isTeen
                ? 'border-slate-200 text-[#0B1310] hover:bg-slate-50 dark:border-emerald-500/20 dark:text-white dark:hover:bg-white/10'
                : 'border-slate-200 text-[#0F172A] hover:bg-slate-50 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className={`lg:hidden border-t px-4 py-4 sm:px-6 ${
            isTeen
              ? 'bg-white border-slate-200 text-[#0B1310] dark:bg-[#07100B] dark:border-emerald-500/15 dark:text-white'
              : 'bg-white border-slate-200 text-[#0F172A] dark:bg-[#050B16] dark:border-slate-800 dark:text-white'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={
                  item.hash && item.hash !== '#top'
                    ? `/${item.routeTarget}${item.hash}`
                    : `/${item.routeTarget}`
                }
                onClick={(e) => handleLinkClick(e, item.routeTarget, item.hash)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium transition-colors ${
                  isTeen
                    ? 'hover:bg-emerald-50 text-slate-800 dark:hover:bg-white/10 dark:text-slate-200'
                    : 'hover:bg-slate-100 text-slate-800 dark:hover:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onPrimaryAction();
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#07AB5F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#059451] cursor-pointer"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
