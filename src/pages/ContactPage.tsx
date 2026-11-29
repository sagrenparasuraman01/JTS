import React, {useEffect, useState} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {COMPANY_INFO, SERVICES} from '../data/company';
import {WebGeometryOverlay} from '../components/BrandMark';

interface ContactPageProps {
  preselectedService?: string;
}

interface FormState {
  fullName: string;
  contactNumber: string;
  email: string;
  serviceRequired: string;
  location: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  contactNumber?: string;
  email?: string;
  serviceRequired?: string;
  location?: string;
  message?: string;
}

export function ContactPage({preselectedService}: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    contactNumber: '',
    email: '',
    serviceRequired: preselectedService || SERVICES[0].title,
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({...prev, serviceRequired: preselectedService}));
    }
  }, [preselectedService]);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = data.contactNumber.replace(/[\s\-()]/g, '');
    if (!cleanPhone || cleanPhone.length < 9 || !/^[+\d]+$/.test(cleanPhone)) {
      nextErrors.contactNumber = 'Please enter a valid contact telephone number.';
    }
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.serviceRequired) {
      nextErrors.serviceRequired = 'Please select the service required.';
    }
    if (!data.location.trim()) {
      nextErrors.location = 'Please specify your location or route (e.g. Ladysmith, N3 Highway, Durban).';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please provide brief details about your vehicle or assistance needed.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmittedData(form);
    }
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  const buildWhatsAppMessageUrl = (data: FormState) => {
    const summary = [
      `Hello Jaydons Towing Services,`,
      `Name: ${data.fullName}`,
      `Phone: ${data.contactNumber}`,
      `Email: ${data.email}`,
      `Service: ${data.serviceRequired}`,
      `Location: ${data.location}`,
      `Details: ${data.message}`,
    ].join('\n');
    return `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(summary)}`;
  };

  return (
    <div>
      {/* Prominent Emergency Contact Banner */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#08090C] py-16 lg:py-20">
        <WebGeometryOverlay className="absolute inset-0 h-full w-full text-white opacity-55" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#DC2626]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#DC2626]/40 bg-[#12141C] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Direct Emergency Dispatch</span>
                </div>
                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                  FOR IMMEDIATE TOWING OR RECOVERY ASSISTANCE, CALL US DIRECTLY.
                </h1>
                <p className="mt-3 text-base text-gray-300">
                  Serving Ladysmith, the N3 Highway, Durban, and surrounding
                  regional routes.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded bg-[#DC2626] px-6 py-3 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono-tabular">Call {COMPANY_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded bg-[#16A34A] px-6 py-3 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#15803D] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info + Enquiry Form */}
      <section className="border-b border-white/10 bg-[#0B0E15] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column: Direct Details + Map */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
                Contact Information
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
                {COMPANY_INFO.name}
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                More than 20 years of trusted towing and recovery services.
              </p>
            </div>

            <div className="divide-y divide-white/10 rounded-lg border border-white/10 bg-[#0F141F]">
              <div className="flex items-start gap-4 p-5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Depot Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Telephone
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-1 inline-block font-mono-tabular text-lg font-semibold text-white transition-colors hover:text-[#EF4444]"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Email Address
                  </p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="mt-1 inline-block break-all text-sm font-medium text-white transition-colors hover:text-[#EF4444]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5">
                <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    WhatsApp Dispatch
                  </p>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4ADE80] transition-colors hover:text-white"
                  >
                    <span>Message +27 82 808 2686 on WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Location Section */}
            <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0F141F]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
                    Google Maps Location
                  </p>
                  <p className="font-display text-lg font-bold text-white uppercase">
                    {COMPANY_INFO.shortAddress}
                  </p>
                </div>
                <a
                  href={COMPANY_INFO.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EF4444] hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>Open Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="aspect-[16/10] w-full bg-[#08090C]">
                <iframe
                  title="Jaydons Towing Services Location Map - 19B Anchor Street, Ladysmith"
                  src={COMPANY_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[25%] contrast-[1.05]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-white/10 bg-[#0F141F] p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-widest text-[#EF4444] uppercase">
                Online Enquiry
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase">
                Request Towing or Recovery Information
              </h2>
              <p className="mt-2 text-sm text-gray-300">
                Complete the enquiry form below. For urgent roadside emergencies,
                please call{' '}
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono-tabular font-semibold text-white underline decoration-[#DC2626] underline-offset-2"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>{' '}
                directly.
              </p>

              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 rounded-lg border border-emerald-500/40 bg-[#0B1713] p-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#22C55E]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white uppercase">
                        Enquiry Recorded — Ready to Dispatch
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-300">
                        Thank you, <span className="font-semibold text-white">{submittedData.fullName}</span>.
                        Your enquiry for{' '}
                        <span className="font-semibold text-white">{submittedData.serviceRequired}</span>{' '}
                        at <span className="font-semibold text-white">{submittedData.location}</span>{' '}
                        has been prepared. For immediate dispatch, send this enquiry straight to our WhatsApp desk or call us now.
                      </p>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={buildWhatsAppMessageUrl(submittedData)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#16A34A] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#15803D]"
                        >
                          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Send Enquiry via WhatsApp</span>
                        </a>
                        <a
                          href={`${COMPANY_INFO.emailHref}?subject=${encodeURIComponent(
                            `Towing Enquiry: ${submittedData.serviceRequired} - ${submittedData.location}`,
                          )}&body=${encodeURIComponent(
                            `Name: ${submittedData.fullName}\nPhone: ${submittedData.contactNumber}\nEmail: ${submittedData.email}\nLocation: ${submittedData.location}\n\nMessage:\n${submittedData.message}`,
                          )}`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded border border-white/20 bg-[#121722] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase hover:border-white"
                        >
                          <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedData(null);
                            setForm({
                              fullName: '',
                              contactNumber: '',
                              email: '',
                              serviceRequired: SERVICES[0].title,
                              location: '',
                              message: '',
                            });
                          }}
                          className="inline-flex min-h-[44px] items-center rounded px-4 py-2.5 text-xs font-semibold text-gray-300 underline hover:text-white"
                        >
                          Submit Another Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold tracking-wider text-gray-300 uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="e.g. Thabo Mokoena"
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-2 block w-full rounded border border-white/15 bg-[#080B11] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-[#DC2626] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contactNumber"
                        className="block text-xs font-semibold tracking-wider text-gray-300 uppercase"
                      >
                        Contact Number *
                      </label>
                      <input
                        id="contactNumber"
                        name="contactNumber"
                        type="tel"
                        required
                        value={form.contactNumber}
                        onChange={(e) => handleFieldChange('contactNumber', e.target.value)}
                        placeholder="e.g. 082 000 0000"
                        aria-invalid={Boolean(errors.contactNumber)}
                        className="mt-2 block w-full rounded border border-white/15 bg-[#080B11] px-4 py-3 font-mono-tabular text-sm text-white placeholder:text-gray-500 focus:border-[#DC2626] focus:outline-none"
                      />
                      {errors.contactNumber && (
                        <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                          {errors.contactNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold tracking-wider text-gray-300 uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 block w-full rounded border border-white/15 bg-[#080B11] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-[#DC2626] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="serviceRequired"
                        className="block text-xs font-semibold tracking-wider text-gray-300 uppercase"
                      >
                        Service Required *
                      </label>
                      <select
                        id="serviceRequired"
                        name="serviceRequired"
                        value={form.serviceRequired}
                        onChange={(e) => handleFieldChange('serviceRequired', e.target.value)}
                        aria-invalid={Boolean(errors.serviceRequired)}
                        className="mt-2 block w-full rounded border border-white/15 bg-[#080B11] px-4 py-3 text-sm text-white focus:border-[#DC2626] focus:outline-none"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                      {errors.serviceRequired && (
                        <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                          {errors.serviceRequired}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs font-semibold tracking-wider text-gray-300 uppercase"
                    >
                      Location *
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => handleFieldChange('location', e.target.value)}
                      placeholder="e.g. Ladysmith CBD, N3 near Van Reenen, or Durban"
                      aria-invalid={Boolean(errors.location)}
                      className="mt-2 block w-full rounded border border-white/15 bg-[#080B11] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-[#DC2626] focus:outline-none"
                    />
                    {errors.location && (
                      <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold tracking-wider text-gray-300 uppercase"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Describe your vehicle type, situation, and destination if applicable."
                      aria-invalid={Boolean(errors.message)}
                      className="mt-2 block w-full rounded border border-white/15 bg-[#080B11] px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:border-[#DC2626] focus:outline-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded bg-[#DC2626] px-6 py-3.5 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#B91C1C] sm:w-auto"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
