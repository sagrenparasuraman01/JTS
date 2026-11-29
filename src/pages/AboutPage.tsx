import React from 'react';
import {ArrowRight, MapPin, MessageCircle, Phone, ShieldCheck} from 'lucide-react';
import {COMPANY_INFO, IMAGES, PageId} from '../data/company';
import {MediaFrame} from '../components/MediaFrame';
import {WebGeometryOverlay} from '../components/BrandMark';

interface AboutPageProps {
  onNavigate: (page: PageId, hash?: string) => void;
}

const CAPABILITY_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Extensive Industry Knowledge',
    body: 'Over 20 years of operational experience navigating urban roads, rural routes, and high-traffic highway corridors across KwaZulu-Natal.',
  },
  {
    number: '02',
    title: 'Light & Heavy Vehicle Recovery',
    body: 'Equipped to recover everyday passenger sedans, 4x4 bakkies, and SUVs as well as heavy commercial vehicles and trucks.',
  },
  {
    number: '03',
    title: 'Professional Accident Recovery Operations',
    body: 'Disciplined winching, stabilisation, and careful handling designed to protect damaged vehicles from secondary harm.',
  },
  {
    number: '04',
    title: 'Accident Scene Clearance',
    body: 'Systematic removal of collision-damaged vehicles and roadway debris to help restore safe traffic flow promptly.',
  },
  {
    number: '05',
    title: 'Roadside Assistance',
    body: 'Practical, reassuring roadside assistance for motorists dealing with unexpected breakdowns and mechanical failures.',
  },
  {
    number: '06',
    title: 'Reliable Service & Customer Satisfaction',
    body: 'Direct telephone communication, honest updates, and dedicated care for every driver and fleet operator we assist.',
  },
];

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#08090C] py-20 lg:py-28">
        <WebGeometryOverlay className="absolute inset-0 h-full w-full text-white opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#DC2626]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
                About Jaydons Towing Services
              </p>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white uppercase leading-[0.98] sm:text-6xl">
                EXPERIENCE YOU CAN TRUST. SERVICE YOU CAN RELY ON.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-gray-300 sm:text-lg">
                For more than 20 years, Jaydons Towing Services has stood as a
                dependable recovery partner for motorists, families, and
                commercial transport operators in Ladysmith, along the N3
                Highway, and into Durban.
              </p>
              <p className="mt-4 text-base leading-relaxed text-gray-300">
                When an unexpected breakdown or road accident happens, calm,
                capable execution matters. From our depot at 19B Anchor Street
                in Ladysmith, our experienced team responds with well-maintained
                recovery vehicles, proven rigging technique, and a genuine
                commitment to safety and customer satisfaction.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-sm text-gray-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                  <span>Over 20 Years Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                  <span>Ladysmith · N3 Highway · Durban</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-white/15 bg-[#0E121B]">
                <MediaFrame
                  src={IMAGES.fleetDepot}
                  alt="Jaydons Towing Services recovery fleet outside the depot"
                  fallbackLabel="Jaydons Towing Fleet"
                  className="aspect-[16/10] w-full"
                  loading="eager"
                />
                <div className="border-t border-white/10 p-5">
                  <p className="font-display text-xl font-bold tracking-wide text-white uppercase">
                    Dedicated Recovery Fleet
                  </p>
                  <p className="mt-1 text-sm text-gray-400">
                    Headquartered at 19B Anchor Street, Ladysmith, KwaZulu-Natal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Strengths & Industry Knowledge */}
      <section
        aria-labelledby="about-strengths-heading"
        className="border-b border-white/10 bg-[#0B0E15] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
              What Sets Our Operations Apart
            </p>
            <h2
              id="about-strengths-heading"
              className="mt-3 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl"
            >
              Two Decades of Hands-On Recovery Expertise
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_HIGHLIGHTS.map((item) => (
              <div
                key={item.number}
                className="rounded-lg border border-white/10 bg-[#0F141F] p-6"
              >
                <p className="font-mono-tabular text-xs font-semibold text-[#EF4444]">
                  {item.number}.
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-white uppercase">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Operations in Action Photo Showcase */}
      <section
        aria-labelledby="operations-gallery-heading"
        className="border-b border-white/10 bg-[#08090C] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
                Field Operations
              </p>
              <h2
                id="operations-gallery-heading"
                className="mt-3 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl"
              >
                Built for Light, Heavy &amp; Accident Recovery
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 self-start rounded border border-white/20 bg-[#111520] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:border-[#DC2626] md:self-auto whitespace-nowrap shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <figure className="overflow-hidden rounded-lg border border-white/10 bg-[#0E121B]">
              <MediaFrame
                src={IMAGES.lightTowing}
                alt="Recovery operator securing a light vehicle on a rollback flatbed"
                fallbackLabel="Light Vehicle Recovery"
                className="aspect-[4/3] w-full"
              />
              <figcaption className="p-5">
                <p className="font-display text-xl font-bold text-white uppercase">
                  Precision Light Vehicle Loading
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Careful wheel-strap securing for sedans, SUVs, and bakkies.
                </p>
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-lg border border-white/10 bg-[#0E121B]">
              <MediaFrame
                src={IMAGES.heavyTowing}
                alt="Heavy commercial truck towing on a KwaZulu-Natal mountain pass"
                fallbackLabel="Heavy Commercial Towing"
                className="aspect-[4/3] w-full"
              />
              <figcaption className="p-5">
                <p className="font-display text-xl font-bold text-white uppercase">
                  Heavy Commercial Recovery
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Dependable heavy towing capacity along N3 grades and regional roads.
                </p>
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-lg border border-white/10 bg-[#0E121B]">
              <MediaFrame
                src={IMAGES.accidentRecovery}
                alt="Night-time highway accident recovery and site clearance"
                fallbackLabel="Accident Recovery"
                className="aspect-[4/3] w-full"
              />
              <figcaption className="p-5">
                <p className="font-display text-xl font-bold text-white uppercase">
                  Controlled Accident Operations
                </p>
                <p className="mt-1 text-sm text-gray-400">
                  Safe winching, scene illumination, and prompt roadway clearance.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Bottom Call To Action */}
      <section className="bg-[#0D1017] py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
              Need Reliable Towing or Recovery Assistance?
            </h2>
            <p className="mt-3 text-base text-gray-300">
              Speak directly with Jaydons Towing Services for immediate
              dispatch or regional recovery enquiries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2.5 rounded bg-[#DC2626] px-6 py-3.5 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-mono-tabular">Call {COMPANY_INFO.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded bg-[#16A34A] px-6 py-3.5 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#15803D] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
