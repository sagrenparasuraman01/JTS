import React, {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {COMPANY_INFO, PageId} from '../data/company';
import {BrandMark} from './BrandMark';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, hash?: string) => void;
}

const NAV_ITEMS: {id: PageId; label: string; href: string}[] = [
  {id: 'home', label: 'Home', href: '/'},
  {id: 'about', label: 'About Us', href: '/about'},
  {id: 'services', label: 'Services', href: '/services'},
  {id: 'contact', label: 'Contact Us', href: '/contact'},
];

export function Navbar({currentPage, onNavigate}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'border-b border-white/15 bg-[#08090C]/65 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Brand Wordmark (single line, no subtitle clutter) */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)] focus-visible:rounded"
          aria-label="Jaydons Towing Services Home"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="font-display text-xl font-bold tracking-wide text-white uppercase whitespace-nowrap">
            Jaydons Towing Services
          </span>
        </a>

        {/* Zone 2: 4 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1 text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)] transition-colors duration-150 ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-100 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 transition-transform duration-150 origin-left ${
                    isActive
                      ? 'scale-x-100 bg-[#DC2626]'
                      : 'scale-x-0 bg-white/70 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Emergency Action + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={COMPANY_INFO.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 rounded bg-[#DC2626] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase shadow-md shadow-black/40 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#B91C1C]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="font-mono-tabular">{COMPANY_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/25 bg-black/35 text-white backdrop-blur-sm transition-colors hover:border-[#DC2626] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-white/10 bg-[#08090C]/90 px-4 py-5 backdrop-blur-lg md:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DC2626]/15 text-white'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold tracking-wider text-[#EF4444] uppercase">
                      Active
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#DC2626] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#16A34A] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
            >
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
