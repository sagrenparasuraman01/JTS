import React, {useState} from 'react';
import {ArrowUpRight, MapPin, Navigation, Phone} from 'lucide-react';
import {COMPANY_INFO, COVERAGE_AREAS, CoverageArea, PageId} from '../data/company';

interface CoverageSectionProps {
  onNavigate?: (page: PageId) => void;
}

export function CoverageSection({onNavigate}: CoverageSectionProps) {
  const [selectedArea, setSelectedArea] = useState<CoverageArea>(COVERAGE_AREAS[0]);

  return (
    <section
      aria-labelledby="coverage-heading"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A0D14] py-20 lg:py-28"
    >
      {/* Subtle dual crimson & cobalt ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#1D4ED8]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-[#DC2626]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
            Operational Footprint
          </p>
          <h2
            id="coverage-heading"
            className="mt-3 font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl"
          >
            Our Coverage Area Across KwaZulu-Natal
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-300">
            Based at 19B Anchor Street in Ladysmith, our fleet operates along the
            N3 Highway corridor down to Durban and surrounding districts,
            handling local and regional recovery operations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Region Selector & Detail Panel */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {COVERAGE_AREAS.map((area) => {
                const isSelected = selectedArea.id === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedArea(area)}
                    className={`group flex w-full items-start justify-between gap-4 rounded-lg border p-4 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#DC2626] bg-[#141925]'
                        : 'border-white/10 bg-[#0E121B] hover:border-white/25 hover:bg-[#121722]'
                    }`}
                  >
                    <div>
                      <p className="font-display text-xl font-bold tracking-wide text-white uppercase">
                        {area.name}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-400">{area.subtitle}</p>
                    </div>
                    <Navigation
                      className={`mt-1 h-4 w-4 shrink-0 transition-colors ${
                        isSelected ? 'text-[#EF4444]' : 'text-gray-500 group-hover:text-gray-300'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Selected Area Breakdown */}
            <div className="rounded-lg border border-white/10 bg-[#111622] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#EF4444] uppercase">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{selectedArea.subtitle}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white uppercase">
                {selectedArea.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-300">
                {selectedArea.description}
              </p>
              <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-gray-300">
                {selectedArea.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#DC2626]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stylized Interactive Corridor Map Visual */}
          <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0D111A] p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                  Primary Dispatch Corridor
                </p>
                <p className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                  Ladysmith — N3 Highway — Durban
                </p>
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded bg-[#DC2626] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="font-mono-tabular">Dispatch: {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="relative my-6 flex-1 overflow-hidden rounded border border-white/10 bg-[#080B11]">
              <svg
                viewBox="0 0 600 340"
                className="h-full w-full min-h-[260px]"
                role="img"
                aria-label="Stylised operational coverage map showing Ladysmith, the N3 Highway corridor, Durban, and regional KwaZulu-Natal routes"
              >
                <defs>
                  <pattern
                    id="kzn-grid"
                    width="30"
                    height="30"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 30 0 L 0 0 0 30"
                      fill="none"
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="1"
                    />
                  </pattern>
                  <linearGradient id="n3-route-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#DC2626" />
                    <stop offset="55%" stopColor="#EF4444" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>

                <rect width="600" height="340" fill="url(#kzn-grid)" />

                {/* Subtle Spider-Web geometric dispatch radials originating from Ladysmith Depot */}
                <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
                  <line x1="165" y1="112" x2="60" y2="40" />
                  <line x1="165" y1="112" x2="290" y2="30" />
                  <line x1="165" y1="112" x2="540" y2="85" />
                  <line x1="165" y1="112" x2="540" y2="305" />
                  <line x1="165" y1="112" x2="245" y2="245" />
                  <line x1="165" y1="112" x2="55" y2="230" />
                  <circle cx="165" cy="112" r="70" fill="none" strokeDasharray="3 5" />
                  <circle cx="165" cy="112" r="145" fill="none" strokeDasharray="3 6" />
                  <circle cx="165" cy="112" r="245" fill="none" strokeDasharray="4 8" />
                </g>

                {/* Regional feeder arcs */}
                <path
                  d="M 165 112 Q 190 195 245 245 T 470 270"
                  fill="none"
                  stroke="rgba(37, 99, 235, 0.35)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />

                {/* Main N3 Highway Route */}
                <path
                  d="M 85 55 C 125 85, 145 100, 165 112 C 235 152, 275 162, 315 185 C 375 220, 420 245, 470 270"
                  fill="none"
                  stroke="url(#n3-route-grad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                {/* Route label */}
                <g transform="translate(290, 144)">
                  <rect
                    x="-40"
                    y="-12"
                    width="80"
                    height="22"
                    rx="3"
                    fill="#111622"
                    stroke="rgba(255,255,255,0.16)"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#F3F4F6"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="500"
                  >
                    N3 CORRIDOR
                  </text>
                </g>

                {/* Interactive Coverage Nodes */}
                {COVERAGE_AREAS.map((area) => {
                  const isActive = selectedArea.id === area.id;
                  const shortLabel =
                    area.id === 'ladysmith'
                      ? 'LADYSMITH (HQ)'
                      : area.id === 'n3-highway'
                        ? 'N3 HIGHWAY'
                        : area.id === 'durban'
                          ? 'DURBAN'
                          : 'REGIONAL OPS';

                  return (
                    <g
                      key={area.id}
                      onClick={() => setSelectedArea(area)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${area.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedArea(area);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={area.coordinates.x}
                          cy={area.coordinates.y}
                          r="20"
                          fill="rgba(220, 38, 38, 0.18)"
                          stroke="#DC2626"
                          strokeWidth="1.2"
                        />
                      )}
                      <circle
                        cx={area.coordinates.x}
                        cy={area.coordinates.y}
                        r={isActive ? '8' : '6'}
                        fill={isActive ? '#DC2626' : '#1E293B'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={area.coordinates.x}
                        y={area.coordinates.y + 24}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#9CA3AF'}
                        fontSize="11"
                        fontFamily="Barlow Condensed, sans-serif"
                        fontWeight="700"
                        letterSpacing="0.06em"
                      >
                        {shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400">
              <span>Click any corridor node above to inspect coverage details.</span>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#EF4444]"
                >
                  <span>Request Location Dispatch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
