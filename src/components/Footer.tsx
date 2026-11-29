import React from 'react';
import {Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {COMPANY_INFO, COVERAGE_AREAS, PageId, SERVICES} from '../data/company';
import {BrandMark} from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const handleLink = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
    hash?: string,
  ) => {
    event.preventDefault();
    onNavigate(page, hash);
  };

  return (
    <footer className="border-t border-white/10 bg-[#06070A] text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Summary */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, 'home')}
              className="inline-flex items-center gap-3 focus-visible:rounded"
            >
              <BrandMark className="h-9 w-9 shrink-0" />
              <span className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                {COMPANY_INFO.name}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
              Over 20 years of hands-on experience in light and heavy vehicle
              towing, accident recovery, site clearance, and roadside
              assistance across Ladysmith, the N3 Highway, and Durban.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="inline-flex h-10 items-center gap-2 rounded border border-white/15 bg-[#10141E] px-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-[#16A34A] hover:bg-[#16A34A]/15"
              >
                <MessageCircle className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={COMPANY_INFO.phoneHref}
                aria-label={`Call ${COMPANY_INFO.phoneDisplay}`}
                className="inline-flex h-10 items-center gap-2 rounded border border-white/15 bg-[#10141E] px-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-[#DC2626] hover:bg-[#DC2626]/15"
              >
                <Phone className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                <span className="font-mono-tabular">{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold tracking-wider text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLink(e, 'home')}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, 'about')}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLink(e, 'services')}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, 'contact')}
                  className="text-gray-400 transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold tracking-wider text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/services#${service.id}`}
                    onClick={(e) => handleLink(e, 'services', service.id)}
                    className="text-gray-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Operational Areas */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold tracking-wider text-white uppercase">
              Contact &amp; Coverage
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono-tabular text-gray-200 transition-colors hover:text-white"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="break-all text-gray-200 transition-colors hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="text-xs font-semibold tracking-wider text-gray-300 uppercase">
                Operational Areas
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-400">
                {COVERAGE_AREAS.map((area) => area.name).join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center">
          <p>{COMPANY_INFO.copyright}</p>
          <p>Ladysmith · N3 Highway · Durban · KwaZulu-Natal</p>
        </div>
      </div>
    </footer>
  );
}
