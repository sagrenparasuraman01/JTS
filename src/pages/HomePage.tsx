import React from 'react';
import {ArrowRight, ArrowUpRight, Phone, ShieldCheck} from 'lucide-react';
import {
  COMPANY_INFO,
  IMAGES,
  PageId,
  SERVICES,
  WHY_CHOOSE_PILLARS,
} from '../data/company';
import {HeroStory} from '../components/HeroStory';
import {CoverageSection} from '../components/CoverageSection';
import {MediaFrame} from '../components/MediaFrame';
import {WebGeometryOverlay} from '../components/BrandMark';

interface HomePageProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const scrollToServices = () => {
    const el = document.getElementById('home-services');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div>
      {/* Cinematic GSAP ScrollTrigger Hero */}
      <HeroStory onNavigate={onNavigate} onSkipToServices={scrollToServices} />

      {/* OUR SERVICES */}
      <section
        id="home-services"
        aria-labelledby="services-heading"
        className="border-t border-white/10 bg-[#08090C] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
                Recovery &amp; Towing Capabilities
              </p>
              <h2
                id="services-heading"
                className="mt-3 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl"
              >
                Our Services
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-300">
                Complete towing, accident recovery, scene clearance, and
                roadside support for passenger motorists and commercial fleets.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 self-start rounded border border-white/20 bg-[#111520] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-[#DC2626] hover:bg-[#161B29] md:self-auto whitespace-nowrap shrink-0"
            >
              <span>View All Service Details</span>
              <ArrowRight className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
            </button>
          </div>

          {/* Asymmetric Bento Grid for 5 Services */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-6">
            {SERVICES.map((service, index) => {
              const isPrimaryRow = index < 2;
              const colSpanClass = isPrimaryRow ? 'md:col-span-3' : 'md:col-span-2';
              return (
                <article
                  key={service.id}
                  className={`group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0E121B] transition-colors duration-150 hover:border-white/25 ${colSpanClass}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <MediaFrame
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackLabel={service.title}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0E121B]/80 to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono-tabular text-xs font-medium text-[#EF4444]">
                        {service.number}. {service.vehiclesCovered}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-white uppercase">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <a
                        href={`/services#${service.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('services', service.id);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:text-[#EF4444]"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE JAYDONS TOWING */}
      <section
        aria-labelledby="why-choose-heading"
        className="border-t border-white/10 bg-[#0B0E15] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            {/* Left Fleet Visual & Credibility Column */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
                  Proven Reliability
                </p>
                <h2
                  id="why-choose-heading"
                  className="mt-3 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl"
                >
                  Why Choose Jaydons Towing?
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-300">
                  With more than 20 years in the towing and recovery industry,
                  we combine capable equipment, disciplined safety procedures,
                  and direct communication when motorists need help most.
                </p>
              </div>

              <div className="relative flex-1 overflow-hidden rounded-lg border border-white/10">
                <MediaFrame
                  src={IMAGES.fleetDepot}
                  alt="Jaydons Towing Services recovery fleet lined up at the depot"
                  fallbackLabel="Over 20 Years Experience"
                  className="h-full min-h-[260px] w-full"
                  imgClassName="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#08090C]/85 via-[#08090C]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#EF4444] uppercase">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Over 20 Years of Experience</span>
                  </div>
                  <p className="mt-1 font-display text-2xl font-bold text-white uppercase">
                    Trusted Recovery Across KwaZulu-Natal
                  </p>
                </div>
              </div>
            </div>

            {/* Right 6 Pillars Clean Unboxed Architectural Grid */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="border-b border-white/10 pb-6 last:border-b-0 sm:last:border-b"
                >
                  <p className="font-mono-tabular text-xs font-semibold text-[#EF4444]">
                    {pillar.number}.
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-white uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-300">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR COVERAGE AREA */}
      <CoverageSection onNavigate={onNavigate} />

      {/* EMERGENCY CALL TO ACTION */}
      <section
        aria-labelledby="emergency-cta-heading"
        className="relative overflow-hidden border-t border-white/10 bg-[#0D1017] py-20 lg:py-24"
      >
        <WebGeometryOverlay className="absolute inset-0 h-full w-full text-[#DC2626] opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#DC2626]/15 via-transparent to-[#1D4ED8]/15"
        />

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
            Immediate Assistance · Ladysmith · N3 Highway · Durban
          </p>
          <h2
            id="emergency-cta-heading"
            className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white uppercase sm:text-6xl"
          >
            STRANDED? ACCIDENT? NEED A TOW?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-200 sm:text-lg">
            Our team is ready to assist with professional towing and recovery
            services.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 rounded bg-[#DC2626] px-7 py-4 text-sm font-bold tracking-wider text-white uppercase shadow-lg shadow-black/50 transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono-tabular">CALL {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded border border-white/25 bg-[#121722] px-7 py-4 text-sm font-semibold tracking-wider text-white uppercase transition-colors duration-150 hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0"
            >
              <span>Contact Us Online</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
