import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ALL_SERVICES_ORDERED, DEFAULT_MEDIA_ASSETS } from '../data/euphoriaData';
import type { MediaOverrides, ServiceItem } from '../types/event';
import { GoldOrnamentRule, Reveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';
import { ServiceMotif } from './ServiceMotif';

interface ServicesSectionProps {
  mediaOverrides: MediaOverrides;
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({
  mediaOverrides,
  onSelectService,
}: ServicesSectionProps) {
  const signaturePhotoServices = ALL_SERVICES_ORDERED.filter((s) => s.featured);
  const additionalEditorialServices = ALL_SERVICES_ORDERED.filter((s) => !s.featured);

  return (
    <section
      id="services"
      className="scroll-mt-16 border-y border-[#111111]/10 bg-[#EDE5D9] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#7D602B] uppercase tabular-nums">
              Chapter 02 · Our Services
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.45rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111111]">
              Crafted Celebrations for{' '}
              <span className="font-normal italic text-[#7D602B]">Every Milestone.</span>
            </h2>
            <GoldOrnamentRule className="mt-6" />
          </div>
          <p className="max-w-md text-[14.5px] leading-[1.82] text-[#4C463E]">
            Twelve dedicated planning and decoration disciplines—from grand wedding stages
            and festive installations to formal corporate conferences and refined hospitality.
          </p>
        </Reveal>

        {/* 6 Signature photo-led monograph cards (01–06) */}
        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {signaturePhotoServices.map((service, idx) => {
            const slotId = service.slotId!;
            const imgSrc = mediaOverrides[slotId] || DEFAULT_MEDIA_ASSETS[slotId].url;
            return (
              <Reveal key={service.id} delay={idx * 0.04} className="flex">
                <article className="group flex w-full flex-col overflow-hidden border border-[#111111]/10 bg-[#FFFFFF] p-2.5 shadow-[0_14px_40px_-28px_rgba(17,17,17,0.18)] transition-all duration-300 hover:border-[#C6A56B]/85 hover:shadow-[0_24px_56px_-26px_rgba(17,17,17,0.28)]">
                  <div className="relative aspect-[4/3.1] w-full overflow-hidden bg-[#111111]">
                    <ResilientImage
                      src={imgSrc}
                      alt={`${service.title} event planning and decoration preview`}
                      fallbackTitle={service.title}
                      className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05] ${
                        service.imageCropClass ?? 'object-center'
                      }`}
                    />
                    {/* Fine inset champagne-gold corner marks revealed softly on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 border border-[#E2CCA0]/0 transition-colors duration-300 group-hover:border-[#E2CCA0]/55"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-4 pt-6 pb-5 sm:px-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-serif text-base italic text-[#7D602B] tabular-nums">
                          {service.number}.
                        </p>
                        <span className="text-[10.5px] tracking-[0.14em] text-[#7A7268] uppercase">
                          {service.portfolioCategory}
                        </span>
                      </div>
                      <h3 className="mt-2 font-serif text-[24px] font-medium leading-snug text-[#111111] transition-colors duration-200 group-hover:text-[#7D602B]">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-[13.5px] leading-[1.78] text-[#554F47]">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#111111]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        aria-label={`Explore more about ${service.title}`}
                        className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap text-[11px] font-semibold tracking-[0.16em] text-[#111111] uppercase transition-colors duration-150 hover:text-[#7D602B]"
                      >
                        <span>Explore More</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#7D602B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                      <span
                        aria-hidden="true"
                        className="h-px w-6 bg-[#C6A56B]/50 transition-all duration-300 group-hover:w-10 group-hover:bg-[#C6A56B]"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Haute-couture editorial ledger for Specialized Services (07–12) */}
        <Reveal className="mt-24">
          <div className="flex flex-col justify-between gap-4 border-t border-[#111111]/16 pt-12 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#7D602B] uppercase tabular-nums">
                Full Roster · 07 — 12
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#111111] sm:text-3xl">
                Additional Specialized{' '}
                <span className="font-normal italic text-[#7D602B]">Services</span>
              </h3>
            </div>
            <p className="text-xs tracking-[0.06em] text-[#554F47]">
              Select any discipline to review tailored inclusions
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-[#111111]/15 lg:grid-cols-2 lg:gap-x-12">
            {additionalEditorialServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between gap-5 border-b border-[#111111]/15 py-7 transition-colors duration-200 hover:bg-[#F8F5EF]/60 sm:flex-row sm:items-center sm:px-4"
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C6A56B]/35 bg-[#111111] text-[#E2CCA0] transition-colors duration-200 group-hover:border-[#C6A56B] group-hover:bg-[#1C1813]">
                    <ServiceMotif motif={service.motif} className="h-8 w-8" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-serif text-sm italic text-[#7D602B] tabular-nums">
                        {service.number}.
                      </span>
                      <h4 className="font-serif text-[21px] font-medium leading-snug text-[#111111] transition-colors duration-150 group-hover:text-[#7D602B]">
                        {service.title}
                      </h4>
                    </div>
                    <p className="mt-2 max-w-[46ch] text-[13.5px] leading-[1.7] text-[#554F47]">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  aria-label={`Explore more about ${service.title}`}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 self-start whitespace-nowrap border-b border-[#111111]/25 pb-0.5 text-[11px] font-semibold tracking-[0.14em] text-[#111111] uppercase transition-colors duration-150 hover:border-[#7D602B] hover:text-[#7D602B] sm:self-center"
                >
                  <span>Explore More</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#7D602B] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
