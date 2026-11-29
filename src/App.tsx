import React, {useCallback, useEffect, useState} from 'react';
import {PageId} from './data/company';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {FloatingContact} from './components/FloatingContact';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {ServicesPage} from './pages/ServicesPage';
import {ContactPage} from './pages/ContactPage';

const PAGE_METADATA: Record<PageId, {title: string; description: string; path: string}> = {
  home: {
    title: 'Jaydons Towing Services | Ladysmith, N3 Highway & Durban Recovery',
    description:
      'Over 20 years of professional towing, accident recovery, site clearance, and roadside assistance across Ladysmith, the N3 Highway, and Durban. Call 082 808 2686.',
    path: '/',
  },
  about: {
    title: 'About Us | Jaydons Towing Services – Over 20 Years Experience',
    description:
      'Learn about Jaydons Towing Services in Ladysmith, KZN. Over 20 years of experience in light and heavy vehicle recovery, accident clearance, and roadside assistance.',
    path: '/about',
  },
  services: {
    title: 'Services | Jaydons Towing Services – Light, Heavy & Accident Recovery',
    description:
      'Explore Light Vehicle Towing, Heavy Vehicle Towing, Accident Recovery, Accident Site Clearance, and Roadside Assistance across Ladysmith, N3 Highway, and Durban.',
    path: '/services',
  },
  contact: {
    title: 'Contact Us | Jaydons Towing Services – Call 082 808 2686',
    description:
      'Contact Jaydons Towing Services at 19B Anchor Street, Ladysmith. Call 082 808 2686, email jaydonstowing@gmail.com, or message us on WhatsApp.',
    path: '/contact',
  },
};

function resolvePageFromPath(pathname: string): PageId {
  const clean = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/about') return 'about';
  if (clean === '/services') return 'services';
  if (clean === '/contact') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    resolvePageFromPath(window.location.pathname),
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined,
  );

  const applySeoMetadata = useCallback((page: PageId) => {
    const meta = PAGE_METADATA[page];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description);
    }
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) {
      ogTitleEl.setAttribute('content', meta.title);
    }
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) {
      ogDescEl.setAttribute('content', meta.description);
    }
  }, []);

  useEffect(() => {
    applySeoMetadata(currentPage);
  }, [currentPage, applySeoMetadata]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (page: PageId, hash?: string, serviceName?: string) => {
      const targetPath = PAGE_METADATA[page].path + (hash ? `#${hash}` : '');
      if (window.location.pathname + window.location.hash !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      if (serviceName) {
        setPreselectedService(serviceName);
      } else if (page !== 'contact') {
        setPreselectedService(undefined);
      }

      setCurrentPage(page);

      requestAnimationFrame(() => {
        if (hash) {
          setTimeout(() => {
            const targetEl = document.getElementById(hash);
            if (targetEl) {
              targetEl.scrollIntoView({behavior: 'smooth', block: 'start'});
            }
          }, 60);
        } else {
          window.scrollTo({top: 0, behavior: 'auto'});
        }
      });
    },
    [],
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#08090C] text-[#F3F4F6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[#DC2626] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" className={`flex-1 ${currentPage !== 'home' ? 'pt-16' : ''}`}>
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && (
          <ContactPage preselectedService={preselectedService} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      <FloatingContact />
    </div>
  );
}
