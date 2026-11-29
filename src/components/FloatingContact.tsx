import React from 'react';
import {MessageCircle, Phone} from 'lucide-react';
import {COMPANY_INFO} from '../data/company';

export function FloatingContact() {
  return (
    <div
      aria-label="Quick Emergency Contact"
      className="fixed right-4 bottom-4 z-50 flex flex-row items-center gap-2.5 sm:right-6 sm:bottom-6 sm:flex-col sm:items-end"
    >
      {/* Green WhatsApp Button */}
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Jaydons Towing Services on WhatsApp"
        className="inline-flex h-11 items-center gap-2 rounded-lg border border-emerald-400/25 bg-[#16A34A] px-3.5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg shadow-black/40 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#15803D] whitespace-nowrap shrink-0"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Red CALL NOW Button */}
      <a
        href={COMPANY_INFO.phoneHref}
        aria-label={`Call Jaydons Towing Services on ${COMPANY_INFO.phoneDisplay}`}
        className="inline-flex h-11 items-center gap-2 rounded-lg border border-red-400/30 bg-[#DC2626] px-4 text-xs font-bold tracking-wider text-white uppercase shadow-lg shadow-black/50 transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Call Now</span>
      </a>
    </div>
  );
}
