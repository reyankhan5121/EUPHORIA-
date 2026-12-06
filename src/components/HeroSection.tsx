import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { COMPANY_INFO } from '../data/euphoriaData';
import { GoldOrnamentRule } from './MotionPrimitives';

interface HeroSectionProps {
  imageUrl: string;
  onPlanEvent: () => void;
}

export function HeroSection({ imageUrl, onPlanEvent }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex h-[100svh] min-h-[680px] max-h-[1040px] w-full flex-col justify-end overflow-hidden bg-[#0B0A09] text-[#F8F5EF]"
    >
      {/* Full-bleed wedding stage photograph with serene Ken Burns drift */}
      <div className="absolute inset-0 overflow-hidden">
        <ResilientImage
          src={imageUrl}
          alt="Grand Indian wedding stage decorated with crimson floral arches, warm chandeliers, and golden spark fountain fireworks"
          fallbackTitle="Euphoria Management"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Measured layered editorial scrim preserving luminous golden fireworks */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0A09]/70 via-[#0B0A09]/42 to-[#0B0A09]/92 sm:via-[#0B0A09]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/88 via-[#0B0A09]/52 to-transparent sm:from-[#0B0A09]/82 sm:via-[#0B0A09]/36"
        />
      </div>

      {/* Archival champagne-gold inset editorial border frame on large screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-[92px] bottom-5 hidden border border-[#C6A56B]/22 lg:block"
      >
        <span className="absolute -top-px -left-px h-4 w-4 border-t border-l border-[#E2CCA0]/70" />
        <span className="absolute -top-px -right-px h-4 w-4 border-t border-r border-[#E2CCA0]/70" />
        <span className="absolute -bottom-px -left-px h-4 w-4 border-b border-l border-[#E2CCA0]/70" />
        <span className="absolute -bottom-px -right-px h-4 w-4 border-b border-r border-[#E2CCA0]/70" />
      </div>

      {/* Hero foreground typography */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20 lg:px-14 lg:pb-20">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-col gap-1.5 text-[11px] font-medium tracking-[0.24em] text-[#E2CCA0] uppercase sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
            <span>{COMPANY_INFO.name}</span>
            <span aria-hidden="true" className="hidden h-1 w-1 rotate-45 bg-[#C6A56B] sm:inline-block" />
            <span className="font-normal text-[#F8F5EF]/82 normal-case tracking-[0.08em]">
              {COMPANY_INFO.cityLabel}
            </span>
          </div>

          <h1 className="font-serif text-[clamp(2.55rem,5.2vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[#FFFFFF]">
            Where Every Celebration Becomes a{' '}
            <span className="font-normal italic text-[#E2CCA0]">Masterpiece.</span>
          </h1>

          <GoldOrnamentRule dark className="mt-7" />

          <p className="mt-6 max-w-xl text-[15px] leading-[1.82] font-normal text-[#F8F5EF]/90 sm:text-[16px] sm:font-light">
            From dream weddings to extraordinary celebrations, we bring your imagination
            to life with creativity, elegance and flawless execution.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={onPlanEvent}
              className="btn-couture-gold inline-flex h-[50px] shrink-0 cursor-pointer items-center justify-center gap-3 whitespace-nowrap px-8 text-[11px] font-semibold tracking-[0.18em] uppercase"
            >
              <span>Plan Your Event</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <a
              href="#portfolio"
              className="inline-flex h-[50px] shrink-0 items-center justify-center whitespace-nowrap border border-[#F8F5EF]/40 bg-[#0B0A09]/35 px-8 text-[11px] font-medium tracking-[0.18em] text-[#F8F5EF] uppercase backdrop-blur-sm transition-colors duration-200 hover:border-[#C6A56B] hover:bg-[#0B0A09]/60 hover:text-[#E2CCA0]"
            >
              Explore Our Work
            </a>
          </div>
        </div>

        {/* Quiet bottom editorial proof strip & scroll cue */}
        <div className="mt-12 flex items-end justify-between border-t border-[#C6A56B]/22 pt-5">
          <p className="text-xs tracking-[0.05em] text-[#F8F5EF]/80 tabular-nums">
            <span className="font-medium text-[#E2CCA0]">4.3 / 5</span>{' '}
            <span>Google Rating</span>
            <span aria-hidden="true" className="mx-3 text-[#C6A56B]/70">·</span>
            <span>{COMPANY_INFO.googleReviewCount} Google Reviews</span>
            <span aria-hidden="true" className="mx-3 hidden text-[#C6A56B]/70 md:inline">·</span>
            <span className="hidden font-serif text-[14.5px] italic text-[#E2CCA0]/95 md:inline">
              &ldquo;{COMPANY_INFO.tagline}&rdquo;
            </span>
          </p>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="hidden items-center gap-3 text-[10.5px] tracking-[0.22em] text-[#F8F5EF]/78 uppercase transition-colors hover:text-[#E2CCA0] sm:inline-flex"
          >
            <span>Scroll</span>
            <span className="relative h-8 w-px overflow-hidden bg-white/25" aria-hidden="true">
              <span className="animate-scroll-line absolute inset-x-0 top-0 h-4 bg-[#C6A56B]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
