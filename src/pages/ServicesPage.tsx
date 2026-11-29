import React from 'react';
import {ArrowRight, CheckCircle2, Mail, Phone} from 'lucide-react';
import {COMPANY_INFO, PageId, SERVICES} from '../data/company';
import {MediaFrame} from '../components/MediaFrame';
import {WebGeometryOverlay} from '../components/BrandMark';

interface ServicesPageProps {
  onNavigate: (page: PageId, hash?: string, preselectedService?: string) => void;
}

export function ServicesPage({onNavigate}: ServicesPageProps) {
  const scrollToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div>
      {/* Services Header & Quick Navigation Index */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#08090C] py-16 lg:py-24">
        <WebGeometryOverlay className="absolute inset-0 h-full w-full text-white opacity-55" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
              Towing &amp; Recovery Solutions
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white uppercase leading-[0.98] sm:text-6xl">
              Our Professional Towing &amp; Recovery Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">
              Backed by over 20 years of industry experience across Ladysmith,
              the N3 Highway, and Durban, every recovery is carried out with
              safety, precision, and care.
            </p>
          </div>

          {/* Interactive Service Quick-Jump Bar */}
          <div
            aria-label="Jump to service"
            className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6"
          >
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded border border-white/15 bg-[#10141F] px-4 py-2 text-xs font-semibold tracking-wider text-gray-200 uppercase transition-colors hover:border-[#DC2626] hover:text-white whitespace-nowrap shrink-0"
              >
                <span className="font-mono-tabular text-[#EF4444]">{service.number}.</span>
                <span>{service.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-white/10 bg-[#08090C]">
        {SERVICES.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-heading`}
              className={`scroll-mt-20 py-16 lg:py-24 ${
                index % 2 === 0 ? 'bg-[#08090C]' : 'bg-[#0B0E15]'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="h-full overflow-hidden rounded-lg border border-white/10 bg-[#0E121B]">
                      <MediaFrame
                        src={service.image}
                        alt={service.imageAlt}
                        fallbackLabel={service.title}
                        className="aspect-[4/3] h-full w-full lg:aspect-auto lg:min-h-[380px]"
                        imgClassName="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <p className="font-mono-tabular text-xs font-semibold tracking-wider text-[#EF4444] uppercase">
                        {service.number}. {service.vehiclesCovered}
                      </p>
                      <h2
                        id={`${service.id}-heading`}
                        className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-5xl"
                      >
                        {service.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-gray-300">
                        {service.detailedDescription}
                      </p>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                          Key Service Benefits
                        </h3>
                        <ul className="mt-3 space-y-2.5">
                          {service.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-2.5 text-sm text-gray-200"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Actions & Direct Contact Info */}
                    <div className="mt-8 border-t border-white/10 pt-6">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={COMPANY_INFO.phoneHref}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#DC2626] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
                        >
                          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Call Now</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onNavigate('contact', undefined, service.title)}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/20 bg-[#121722] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0"
                        >
                          <span>Enquire About This Service</span>
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-400">
                        <a
                          href={COMPANY_INFO.phoneHref}
                          className="inline-flex items-center gap-1.5 font-mono-tabular text-gray-200 hover:text-white"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
                          <span>{COMPANY_INFO.phoneDisplay}</span>
                        </a>
                        <a
                          href={COMPANY_INFO.emailHref}
                          className="inline-flex items-center gap-1.5 text-gray-200 hover:text-white"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
                          <span>{COMPANY_INFO.email}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
