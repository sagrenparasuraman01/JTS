import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Custom geometric Spider-Man-inspired web-shield + recovery hook emblem.
 * Sharp, serious, industrial silhouette suitable for a heavy recovery brand.
 */
export function BrandMark({className = 'w-9 h-9'}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer angular shield */}
      <path
        d="M24 3L43 10.5V24.5C43 34.8 34.6 42.4 24 45.5C13.4 42.4 5 34.8 5 24.5V10.5L24 3Z"
        fill="#0D111A"
        stroke="#DC2626"
        strokeWidth="2.2"
      />
      {/* Subtle cobalt blue inner facet */}
      <path
        d="M24 6.5L39.5 12.6V24.2C39.5 32.5 32.6 38.8 24 41.6C15.4 38.8 8.5 32.5 8.5 24.2V12.6L24 6.5Z"
        stroke="#2563EB"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Precision geometric web spokes */}
      <path
        d="M24 6.5V41.6M8.5 16.5L39.5 30.5M39.5 16.5L8.5 30.5"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1"
      />
      <path
        d="M14.5 13.5L24 17.5L33.5 13.5L35 24L31 33L24 36.5L17 33L13 24L14.5 13.5Z"
        stroke="rgba(220,38,38,0.4)"
        strokeWidth="1"
      />
      {/* Bold central JT / Recovery Hook Monogram */}
      <path
        d="M17.5 16H30.5V20H26V28.5C26 31.2 24.1 33 21.3 33C18.8 33 17.2 31.6 16.8 29.4L20.4 28.6C20.6 29.4 21 29.8 21.6 29.8C22.2 29.8 22.5 29.3 22.5 28.4V20H17.5V16Z"
        fill="#FFFFFF"
      />
      {/* Crimson directional chevron accent */}
      <path d="M28.5 24.5L32.5 28L28.5 31.5V24.5Z" fill="#DC2626" />
    </svg>
  );
}

interface WebGeometryOverlayProps {
  className?: string;
}

/**
 * Architectural geometric spider-web background linework.
 * Restrained opacity so it enhances depth without cluttering typography.
 */
export function WebGeometryOverlay({className = ''}: WebGeometryOverlayProps) {
  return (
    <svg
      viewBox="0 0 1200 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="1" opacity="0.14">
        {/* Radial spokes from upper right focal anchor */}
        <line x1="960" y1="140" x2="1200" y2="0" />
        <line x1="960" y1="140" x2="1200" y2="260" />
        <line x1="960" y1="140" x2="1120" y2="700" />
        <line x1="960" y1="140" x2="680" y2="700" />
        <line x1="960" y1="140" x2="220" y2="620" />
        <line x1="960" y1="140" x2="0" y2="300" />
        <line x1="960" y1="140" x2="160" y2="0" />
        <line x1="960" y1="140" x2="640" y2="0" />
        {/* Concentric angular web rings */}
        <polygon points="960,60 1045,95 1060,185 995,255 900,245 855,165 890,85" />
        <polygon points="960,-40 1135,35 1170,235 1035,380 830,365 740,190 815,20" />
        <polygon points="960,-160 1245,-35 1300,305 1080,535 740,510 595,225 720,-65" />
      </g>
    </svg>
  );
}
