import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { DEFAULT_MEDIA_ASSETS } from '../data/euphoriaData';
import type { MediaOverrides, ServiceItem } from '../types/event';
import { ResilientImage } from './ResilientImage';
import { ServiceMotif } from './ServiceMotif';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  mediaOverrides: MediaOverrides;
  onClose: () => void;
  onEnquire: (serviceTitle: string) => void;
}

export function ServiceDetailModal({
  service,
  mediaOverrides,
  onClose,
  onEnquire,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  const imgSrc = service.slotId
    ? mediaOverrides[service.slotId] || DEFAULT_MEDIA_ASSETS[service.slotId].url
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#C6A56B]/30 bg-[#F8F5EF] text-[#111111]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${service.title} details`}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-[#111111]/85 text-[#F8F5EF] transition-colors hover:bg-[#C6A56B] hover:text-[#111111]"
        >
          <X className="h-4 w-4" />
        </button>

        {imgSrc ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111111]">
            <ResilientImage
              src={imgSrc}
              alt={`${service.title} event preview`}
              fallbackTitle={service.title}
              className="h-full w-full object-cover object-center"
            />
          </div>
        ) : (
          <div className="flex items-center justify-between border-b border-[#C6A56B]/25 bg-[#111111] px-8 py-9 text-[#C6A56B]">
            <div>
              <p className="text-xs tracking-[0.18em] text-[#D8BE8D] uppercase tabular-nums">
                Service {service.number}
              </p>
              <p className="mt-1 font-serif text-lg italic text-[#F8F5EF]/85">
                Bespoke Event Planning &amp; Coordination
              </p>
            </div>
            <ServiceMotif motif={service.motif} className="h-14 w-14 text-[#C6A56B]" />
          </div>
        )}

        <div className="p-6 sm:p-9">
          <p className="text-xs font-medium tracking-[0.16em] text-[#7D602B] uppercase tabular-nums">
            {service.number} · {service.portfolioCategory}
          </p>

          <h3
            id="service-modal-title"
            className="mt-2 font-serif text-3xl font-medium text-[#111111]"
          >
            {service.title}
          </h3>

          <p className="mt-4 text-[15px] leading-[1.75] text-[#3B3630]">
            {service.overview}
          </p>

          <div className="mt-7 border-t border-[#111111]/12 pt-6">
            <h4 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase">
              Key Inclusions
            </h4>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.inclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#4C463E]"
                >
                  <Check
                    className="mt-1 h-3.5 w-3.5 shrink-0 text-[#7D602B]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/12 pt-6">
            <button
              type="button"
              onClick={() => onEnquire(service.title)}
              className="inline-flex h-11 cursor-pointer items-center gap-2 whitespace-nowrap bg-[#C6A56B] px-6 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition-colors hover:bg-[#D8BE8D]"
            >
              <span>Enquire for {service.title}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 cursor-pointer items-center whitespace-nowrap px-4 text-xs font-medium tracking-[0.12em] text-[#554F47] uppercase transition-colors hover:text-[#111111]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
