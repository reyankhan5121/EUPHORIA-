import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import {
  ALL_SERVICES_ORDERED,
  COMPANY_INFO,
  GUEST_COUNT_OPTIONS,
} from '../data/euphoriaData';
import type {
  EnquiryFormData,
  EnquiryValidationErrors,
  SavedEnquiry,
} from '../types/event';
import { buildWhatsAppEnquiryUrl, validateEnquiryForm } from '../utils/eventUtils';
import { BrandMark } from './BrandMark';
import { GoldOrnamentRule, Reveal } from './MotionPrimitives';

interface ContactSectionProps {
  preselectedEventType: string;
  savedEnquiries: SavedEnquiry[];
  onEnquirySubmitted: (enquiry: SavedEnquiry) => void;
}

const EMPTY_FORM: EnquiryFormData = {
  fullName: '',
  phone: '',
  eventType: '',
  eventDate: '',
  guestCount: '',
  venue: '',
  message: '',
};

export function ContactSection({
  preselectedEventType,
  savedEnquiries,
  onEnquirySubmitted,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<EnquiryFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SavedEnquiry | null>(null);

  useEffect(() => {
    if (!preselectedEventType) return;
    setFormData((prev) => ({ ...prev, eventType: preselectedEventType }));
    setErrors((prev) => ({ ...prev, eventType: undefined }));
    setSubmittedRecord(null);
  }, [preselectedEventType]);

  const handleFieldChange = (field: keyof EnquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateEnquiryForm(formData);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const record: SavedEnquiry = {
      ...formData,
      fullName: formData.fullName.trim(),
      phone: formData.phone.trim(),
      eventType: formData.eventType.trim(),
      eventDate: formData.eventDate.trim(),
      venue: formData.venue.trim(),
      message: formData.message.trim(),
      id: `enq-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onEnquirySubmitted(record);
    setSubmittedRecord(record);
    setErrors({});
    setFormData(EMPTY_FORM);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[#F8F5EF] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Centered / balanced opening chapter header */}
        <Reveal className="flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#7D602B] uppercase tabular-nums">
              Chapter 07 · Contact &amp; Enquiry
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.45rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111111]">
              Let&apos;s Make It{' '}
              <span className="font-normal italic text-[#7D602B]">Happen.</span>
            </h2>
            <GoldOrnamentRule className="mt-6" />
          </div>
          <p className="max-w-md text-[14.5px] leading-[1.82] text-[#554F47]">
            Share your preferred date, celebration style, and guest count. Our team in
            Durgapur will connect with tailored concepts and transparent planning guidance.
          </p>
        </Reveal>

        {/* High-contrast luxury magazine spread: Velvet Obsidian Studio Card + Crisp White Consultation Form */}
        <div className="grid grid-cols-1 items-stretch border border-[#111111]/12 shadow-[0_32px_80px_-42px_rgba(17,17,17,0.3)] lg:grid-cols-12">
          {/* Left column: Velvet Obsidian letterpress studio card */}
          <div className="luxury-grain flex flex-col justify-between bg-[#111111] p-7 text-[#F8F5EF] sm:p-10 lg:col-span-5 lg:p-11">
            <div className="relative z-10 flex flex-1 flex-col justify-between border border-[#C6A56B]/28 p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <BrandMark className="h-7 w-7 text-[#C6A56B]" />
                  <div>
                    <p className="font-serif text-base font-medium tracking-[0.14em] text-[#FFFFFF]">
                      {COMPANY_INFO.name}
                    </p>
                    <p className="text-[11px] tracking-[0.08em] text-[#E2CCA0]/85">
                      {COMPANY_INFO.category}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-7 border-t border-[#C6A56B]/22 pt-8">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-[#C6A56B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#E2CCA0] uppercase">
                        Studio Address
                      </p>
                      <address className="mt-1.5 not-italic text-[14px] leading-[1.78] text-[#F8F5EF]/84">
                        {COMPANY_INFO.address}
                      </address>
                      <a
                        href={COMPANY_INFO.mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#E2CCA0] underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-1 h-4 w-4 shrink-0 text-[#C6A56B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#E2CCA0] uppercase">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="mt-1.5 block font-serif text-xl tracking-wide text-[#FFFFFF] tabular-nums transition-colors hover:text-[#E2CCA0]"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                      <a
                        href={COMPANY_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#E2CCA0] underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Chat directly on WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Star
                      className="mt-1 h-4 w-4 shrink-0 fill-[#C6A56B] text-[#C6A56B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#E2CCA0] uppercase">
                        Google Rating
                      </p>
                      <p className="mt-1.5 text-[14px] text-[#F8F5EF]/82 tabular-nums">
                        <span className="font-semibold text-[#FFFFFF]">4.3/5</span>
                        <span aria-hidden="true" className="mx-2 text-[#C6A56B]">·</span>
                        <span>{COMPANY_INFO.googleReviewCount} Google Reviews</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 border-t border-[#C6A56B]/22 pt-5">
                <p className="font-serif text-base italic text-[#E2CCA0]/92">
                  &ldquo;{COMPANY_INFO.tagline}&rdquo;
                </p>

                {savedEnquiries.length > 0 && (
                  <div
                    data-testid="recent-enquiries"
                    className="mt-5 border border-[#C6A56B]/30 bg-[#1A1815] p-4"
                  >
                    <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#E2CCA0] uppercase tabular-nums">
                      Recent Saved Enquiries ({savedEnquiries.length})
                    </p>
                    <ul className="mt-2.5 divide-y divide-white/10">
                      {savedEnquiries.slice(0, 3).map((item) => (
                        <li
                          key={item.id}
                          className="flex items-baseline justify-between gap-3 py-1.5 text-xs text-[#F8F5EF]/80"
                        >
                          <span className="truncate font-medium text-[#FFFFFF]">
                            {item.fullName} · {item.eventType}
                          </span>
                          <span className="shrink-0 tabular-nums text-[#E2CCA0]">
                            {item.eventDate}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right column: pristine alabaster private consultation form */}
          <div className="bg-[#FFFFFF] p-7 sm:p-10 lg:col-span-7 lg:p-12">
            {submittedRecord ? (
              <div data-testid="enquiry-confirmation" className="py-4">
                <div className="flex items-center gap-2.5 text-[#7D602B]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                    Enquiry Recorded
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-3xl font-medium text-[#111111]">
                  Thank you,{' '}
                  <span className="font-normal italic text-[#7D602B]">
                    {submittedRecord.fullName}.
                  </span>
                </h3>
                <p className="mt-3 text-[15px] leading-[1.78] text-[#554F47]">
                  Your event brief has been saved. For the fastest response from our
                  Durgapur planning team, send these details directly via WhatsApp or call{' '}
                  {COMPANY_INFO.phoneDisplay}.
                </p>

                <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-[#111111]/12 py-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] tracking-[0.08em] text-[#554F47] uppercase">
                      Event Type
                    </dt>
                    <dd className="mt-1 font-medium text-[#111111]">
                      {submittedRecord.eventType}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.08em] text-[#554F47] uppercase">
                      Preferred Date
                    </dt>
                    <dd className="mt-1 font-medium text-[#111111] tabular-nums">
                      {submittedRecord.eventDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.08em] text-[#554F47] uppercase">
                      Phone Number
                    </dt>
                    <dd className="mt-1 font-medium text-[#111111] tabular-nums">
                      {submittedRecord.phone}
                    </dd>
                  </div>
                  {submittedRecord.guestCount && (
                    <div>
                      <dt className="text-[11px] tracking-[0.08em] text-[#554F47] uppercase">
                        Estimated Guests
                      </dt>
                      <dd className="mt-1 font-medium text-[#111111]">
                        {submittedRecord.guestCount}
                      </dd>
                    </div>
                  )}
                  {submittedRecord.venue && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] tracking-[0.08em] text-[#554F47] uppercase">
                        Venue / Location
                      </dt>
                      <dd className="mt-1 font-medium text-[#111111]">
                        {submittedRecord.venue}
                      </dd>
                    </div>
                  )}
                  {submittedRecord.message && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] tracking-[0.08em] text-[#554F47] uppercase">
                        Event Notes
                      </dt>
                      <dd className="mt-1 text-[#3B3630]">{submittedRecord.message}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={buildWhatsAppEnquiryUrl(
                      submittedRecord,
                      COMPANY_INFO.whatsappDigits
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-couture-gold inline-flex h-12 cursor-pointer items-center gap-2 whitespace-nowrap px-7 text-[11px] font-semibold tracking-[0.16em] uppercase"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Brief on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="inline-flex h-12 cursor-pointer items-center whitespace-nowrap border border-[#111111]/25 px-6 text-[11px] font-medium tracking-[0.14em] text-[#111111] uppercase transition-colors hover:border-[#111111]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Event enquiry form">
                <div className="border-b border-[#111111]/10 pb-6">
                  <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#7D602B] uppercase">
                    Complimentary Consultation
                  </p>
                  <h3 className="mt-1.5 font-serif text-[26px] font-medium text-[#111111] sm:text-3xl">
                    Request a Private Brief
                  </h3>
                  <p className="mt-1.5 text-xs text-[#554F47]">
                    Fields marked with <span aria-hidden="true">*</span> are required.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      className={`mt-2 h-11 w-full border-0 border-b bg-[#F8F5EF]/55 px-3 text-sm text-[#111111] placeholder:text-[#7A7268] transition-colors focus:bg-[#F8F5EF] focus:outline-none ${
                        errors.fullName
                          ? 'border-[#9E2A2B]'
                          : 'border-[#111111]/25 focus:border-[#7D602B]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-full-name"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase"
                    >
                      Phone Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className={`mt-2 h-11 w-full border-0 border-b bg-[#F8F5EF]/55 px-3 text-sm text-[#111111] tabular-nums placeholder:text-[#7A7268] transition-colors focus:bg-[#F8F5EF] focus:outline-none ${
                        errors.phone
                          ? 'border-[#9E2A2B]'
                          : 'border-[#111111]/25 focus:border-[#7D602B]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="error-phone"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Event Type */}
                  <div>
                    <label
                      htmlFor="enquiry-event-type"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase"
                    >
                      Event Type <span aria-hidden="true">*</span>
                    </label>
                    <div className="relative mt-2">
                      <select
                        id="enquiry-event-type"
                        name="eventType"
                        required
                        aria-invalid={Boolean(errors.eventType)}
                        aria-describedby={errors.eventType ? 'error-event-type' : undefined}
                        value={formData.eventType}
                        onChange={(e) => handleFieldChange('eventType', e.target.value)}
                        className={`h-11 w-full appearance-none border-0 border-b bg-[#F8F5EF]/55 pr-9 pl-3 text-sm text-[#111111] transition-colors focus:bg-[#F8F5EF] focus:outline-none ${
                          errors.eventType
                            ? 'border-[#9E2A2B]'
                            : 'border-[#111111]/25 focus:border-[#7D602B]'
                        }`}
                      >
                        <option value="">Select event category</option>
                        {ALL_SERVICES_ORDERED.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.number}. {service.title}
                          </option>
                        ))}
                        <option value="Festive Decoration (Durga Puja / Ganesh)">
                          Festive Decoration (Durga Puja / Ganesh)
                        </option>
                        <option value="Other Special Celebration">
                          Other Special Celebration
                        </option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7D602B]"
                      />
                    </div>
                    {errors.eventType && (
                      <p
                        id="error-event-type"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.eventType}</span>
                      </p>
                    )}
                  </div>

                  {/* Event Date */}
                  <div>
                    <label
                      htmlFor="enquiry-event-date"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase"
                    >
                      Event Date <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-event-date"
                      name="eventDate"
                      type="date"
                      required
                      aria-invalid={Boolean(errors.eventDate)}
                      aria-describedby={errors.eventDate ? 'error-event-date' : undefined}
                      value={formData.eventDate}
                      onChange={(e) => handleFieldChange('eventDate', e.target.value)}
                      className={`mt-2 h-11 w-full border-0 border-b bg-[#F8F5EF]/55 px-3 text-sm text-[#111111] tabular-nums transition-colors focus:bg-[#F8F5EF] focus:outline-none ${
                        errors.eventDate
                          ? 'border-[#9E2A2B]'
                          : 'border-[#111111]/25 focus:border-[#7D602B]'
                      }`}
                    />
                    {errors.eventDate && (
                      <p
                        id="error-event-date"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9E2A2B]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.eventDate}</span>
                      </p>
                    )}
                  </div>

                  {/* Estimated Guests */}
                  <div>
                    <label
                      htmlFor="enquiry-guests"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase"
                    >
                      Estimated Guests
                    </label>
                    <div className="relative mt-2">
                      <select
                        id="enquiry-guests"
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={(e) => handleFieldChange('guestCount', e.target.value)}
                        className="h-11 w-full appearance-none border-0 border-b border-[#111111]/25 bg-[#F8F5EF]/55 pr-9 pl-3 text-sm text-[#111111] transition-colors focus:border-[#7D602B] focus:bg-[#F8F5EF] focus:outline-none"
                      >
                        <option value="">Optional guest estimate</option>
                        {GUEST_COUNT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#7D602B]"
                      />
                    </div>
                  </div>

                  {/* Venue / Location */}
                  <div>
                    <label
                      htmlFor="enquiry-venue"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase"
                    >
                      Venue / Location
                    </label>
                    <input
                      id="enquiry-venue"
                      name="venue"
                      type="text"
                      value={formData.venue}
                      onChange={(e) => handleFieldChange('venue', e.target.value)}
                      placeholder="e.g. Durgapur, West Bengal"
                      className="mt-2 h-11 w-full border-0 border-b border-[#111111]/25 bg-[#F8F5EF]/55 px-3 text-sm text-[#111111] placeholder:text-[#7A7268] transition-colors focus:border-[#7D602B] focus:bg-[#F8F5EF] focus:outline-none"
                    />
                  </div>

                  {/* Event Details / Message */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-message"
                      className="block text-[11px] font-semibold tracking-[0.12em] text-[#111111] uppercase"
                    >
                      Event Vision &amp; Notes
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Share your preferred floral palette, theme ideas, catering preferences, or questions..."
                      className="mt-2 w-full border-0 border-b border-[#111111]/25 bg-[#F8F5EF]/55 p-3 text-sm leading-relaxed text-[#111111] placeholder:text-[#7A7268] transition-colors focus:border-[#7D602B] focus:bg-[#F8F5EF] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-9 flex flex-col justify-between gap-4 border-t border-[#111111]/10 pt-6 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="btn-couture-gold inline-flex h-12 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap px-9 text-[11px] font-semibold tracking-[0.18em] uppercase"
                  >
                    Submit Enquiry
                  </button>
                  <p className="text-xs text-[#554F47]">
                    Or speak directly:{' '}
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-medium text-[#111111] tabular-nums underline-offset-4 hover:underline"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
