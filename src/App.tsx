import { useCallback, useEffect, useState } from 'react';
import { CompanyLandingPage } from './components/CompanyLandingPage';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PolicyModal, type ModalType } from './components/PolicyModal';
import { TeenLandingPage } from './components/TeenLandingPage';
import { buildSeoMetadata, resolveRoute, type PageRoute } from './utils/seoAndForms';
import {
  applyThemeToDocument,
  persistThemePreference,
  readStoredThemePreference,
  type ThemePreference,
} from './utils/theme';

function upsertMeta(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => resolveRoute(window.location.pathname));
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [themePreference, setThemePreference] = useState<ThemePreference>(() =>
    readStoredThemePreference(),
  );

  // Sync theme preference and listen to OS/system color scheme changes
  useEffect(() => {
    applyThemeToDocument(themePreference);
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event: MediaQueryListEvent) => {
      applyThemeToDocument(themePreference, event.matches);
    };
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange);
      return () => mediaQuery.removeEventListener('change', handleSystemChange);
    }
    mediaQuery.addListener(handleSystemChange);
    return () => mediaQuery.removeListener(handleSystemChange);
  }, [themePreference]);

  // Sync browser history back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Normalize bare "/" to "/teen" seamlessly without breaking direct "/company" URLs
  useEffect(() => {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState({}, '', '/teen');
    }
  }, []);

  // Synchronize per-page technical SEO tags and JSON-LD structured data
  useEffect(() => {
    const origin = window.location.origin.includes('localhost')
      ? 'https://www.funngro.com'
      : window.location.origin;
    const seo = buildSeoMetadata(route, origin);

    document.title = seo.title;
    upsertMeta('meta[name="description"]', 'name', 'description', seo.description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywords.join(', '));
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonicalUrl);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.ogTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.ogDescription);
    upsertLink('canonical', seo.canonicalUrl);

    const scriptId = 'funngro-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(seo.schemas);
  }, [route]);

  const handleNavigate = useCallback(
    (target: PageRoute, hash?: string) => {
      const nextUrl = hash && hash !== '#top' ? `/${target}${hash}` : `/${target}`;
      if (target !== route) {
        window.history.pushState({}, '', nextUrl);
        setRoute(target);
        if (!hash || hash === '#top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          window.setTimeout(() => {
            const id = hash.replace(/^#/, '');
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
        return;
      }

      if (!hash || hash === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const id = hash.replace(/^#/, '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [route],
  );

  const handlePrimaryNavbarAction = useCallback(() => {
    if (route === 'teen') {
      setActiveModal('download');
    } else {
      const formSection = document.getElementById('contact-us');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
        const input = document.getElementById('company-name') as HTMLInputElement | null;
        window.setTimeout(() => input?.focus(), 350);
      }
    }
  }, [route]);

  const handleChangeTheme = useCallback((nextTheme: ThemePreference) => {
    setThemePreference(nextTheme);
    persistThemePreference(nextTheme);
    applyThemeToDocument(nextTheme);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1310] dark:bg-[#060D09] dark:text-[#F1F7F4]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#07AB5F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar
        route={route}
        themePreference={themePreference}
        onChangeTheme={handleChangeTheme}
        onNavigate={handleNavigate}
        onPrimaryAction={handlePrimaryNavbarAction}
      />

      <div id="main-content" className="flex-1">
        {route === 'teen' ? (
          <TeenLandingPage
            onNavigate={handleNavigate}
            onOpenDownload={() => setActiveModal('download')}
            onOpenSharkTank={() => setActiveModal('shark-tank')}
          />
        ) : (
          <CompanyLandingPage
            onNavigate={handleNavigate}
            onOpenSharkTank={() => setActiveModal('shark-tank')}
          />
        )}
      </div>

      <Footer
        route={route}
        onNavigate={handleNavigate}
        onOpenLegal={(type) => setActiveModal(type)}
      />

      <PolicyModal modal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
