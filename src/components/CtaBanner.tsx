import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/euphoriaData';
import { GoldOrnamentRule, Reveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface CtaBannerProps {
  imageUrl: string;
  onPlanEvent: () => void;
}

export function CtaBanner({ imageUrl, onPlanEvent }: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B0A09] py-28 text-[#F8F5EF] sm:py-36 lg:py-40">
      <div className="absolute inset-0">
        <ResilientImage
          src={imageUrl}
          alt="Wedding stage framed by yellow floral aisle arrangements beneath warm evening fairy lights"
          fallbackTitle="Euphoria Management"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B0A09]/76"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0A09]/75 via-transparent to-[#0B0A09]/85"
        />
      </div>

      {/* Archival champagne-gold inset editorial border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 hidden border border-[#C6A56B]/28 lg:block"
      >
        <span className="absolute -top-px -left-px h-4 w-4 border-t border-l border-[#E2CCA0]/75" />
        <span className="absolute -top-px -right-px h-4 w-4 border-t border-r border-[#E2CCA0]/75" />
        <span className="absolute -bottom-px -left-px h-4 w-4 border-b border-l border-[#E2CCA0]/75" />
        <span className="absolute -bottom-px -right-px h-4 w-4 border-b border-r border-[#E2CCA0]/75" />
      </div>

      <Reveal className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="text-[11px] font-medium tracking-[0.26em] text-[#E2CCA0] uppercase">
          {COMPANY_INFO.name}
        </p>

        <h2 className="mt-5 font-serif text-[clamp(2.3rem,4.4vw,4rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]">
          Your Dream Event{' '}
          <span className="font-normal italic text-[#E2CCA0]">Starts Here.</span>
        </h2>

        <GoldOrnamentRule align="center" dark className="mt-7" />

        <p className="mx-auto mt-6 max-w-xl text-[15.5px] leading-[1.85] font-light text-[#F8F5EF]/90">
          Let&apos;s create something beautiful together. Tell us your vision and let
          Euphoria Management make it unforgettable.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={onPlanEvent}
            className="btn-couture-gold inline-flex h-[50px] shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap px-8 text-[11px] font-semibold tracking-[0.18em] uppercase"
          >
            <span>Let&apos;s Plan Your Event</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <a
            href={COMPANY_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[50px] shrink-0 items-center gap-2.5 whitespace-nowrap border border-[#F8F5EF]/42 bg-[#0B0A09]/40 px-8 text-[11px] font-medium tracking-[0.16em] text-[#F8F5EF] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#C6A56B] hover:text-[#E2CCA0]"
          >
            <MessageCircle className="h-4 w-4 text-[#E2CCA0]" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
