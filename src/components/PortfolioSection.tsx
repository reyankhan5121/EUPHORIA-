import { useMemo } from 'react';
import { Expand, ImagePlus } from 'lucide-react';
import { PORTFOLIO_CATEGORIES } from '../data/euphoriaData';
import type { PortfolioCategory, PortfolioItem } from '../types/event';
import { countPortfolioByCategory, filterPortfolioByCategory } from '../utils/eventUtils';
import { GoldOrnamentRule, Reveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  items: PortfolioItem[];
  activeCategory: PortfolioCategory;
  onCategoryChange: (category: PortfolioCategory) => void;
  onOpenLightbox: (list: PortfolioItem[], index: number) => void;
  onOpenPhotoManager: () => void;
  hasCustomPhotos: boolean;
}

export function PortfolioSection({
  items,
  activeCategory,
  onCategoryChange,
  onOpenLightbox,
  onOpenPhotoManager,
  hasCustomPhotos,
}: PortfolioSectionProps) {
  const filteredItems = useMemo(
    () => filterPortfolioByCategory(items, activeCategory),
    [items, activeCategory]
  );

  const counts = useMemo(
    () => countPortfolioByCategory(items, PORTFOLIO_CATEGORIES),
    [items]
  );

  return (
    <section
      id="portfolio"
      className="luxury-grain gallery-spotlight scroll-mt-16 bg-[#0D0C0B] py-24 text-[#F8F5EF] sm:py-32 lg:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header row */}
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#E2CCA0] uppercase tabular-nums">
              Chapter 03 · Our Portfolio
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.5rem)] font-medium leading-[1.09] tracking-[-0.015em] text-[#FFFFFF]">
              Our Work. Our Passion.{' '}
              <span className="font-normal italic text-[#E2CCA0]">Your Memories.</span>
            </h2>
            <GoldOrnamentRule dark className="mt-6" />
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-[14px] leading-[1.78] text-[#F8F5EF]/74 lg:text-right">
              {hasCustomPhotos
                ? 'Explore uploaded client event photography alongside curated stage concepts.'
                : 'Illustrative preview visuals matched to your signature setups. Replace any frame with your own event photographs.'}
            </p>
            <button
              type="button"
              onClick={onOpenPhotoManager}
              className="inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap border border-[#C6A56B]/55 bg-[#171513] px-5 text-[11px] font-medium tracking-[0.16em] text-[#E2CCA0] uppercase transition-colors duration-200 hover:border-[#E2CCA0] hover:bg-[#C6A56B] hover:text-[#111111]"
            >
              <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload Client Photos</span>
            </button>
          </div>
        </Reveal>

        {/* Refined editorial underline filter tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/14"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count = counts[category] ?? 0;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`relative inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-[12px] tracking-[0.09em] transition-colors duration-200 ${
                  isActive
                    ? 'font-medium text-[#E2CCA0]'
                    : 'text-[#F8F5EF]/68 hover:text-[#FFFFFF]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-serif text-[12px] italic tabular-nums ${
                    isActive ? 'text-[#C6A56B]' : 'text-[#F8F5EF]/42'
                  }`}
                >
                  ({count})
                </span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-[#C6A56B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Balanced dark-room museum exhibition grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-14 border border-white/12 bg-[#151311] px-6 py-16 text-center">
            <p className="font-serif text-xl text-[#F8F5EF]">
              No photographs in this category yet.
            </p>
            <p className="mt-2 text-sm text-[#F8F5EF]/65">
              Upload your event photography directly or browse all categories.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onCategoryChange('All')}
                className="btn-couture-gold inline-flex h-10 cursor-pointer items-center whitespace-nowrap px-5 text-xs font-semibold tracking-[0.12em] uppercase"
              >
                Show All
              </button>
              <button
                type="button"
                onClick={onOpenPhotoManager}
                className="inline-flex h-10 cursor-pointer items-center whitespace-nowrap border border-white/30 px-5 text-xs font-medium tracking-[0.12em] text-[#F8F5EF] uppercase"
              >
                Upload Photo
              </button>
            </div>
          </div>
        ) : (
          <div
            data-testid="portfolio-grid"
            className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-8"
          >
            {filteredItems.map((item, idx) => {
              const isAllSix = activeCategory === 'All' && filteredItems.length >= 6;
              let spanClass = 'lg:col-span-4';
              let aspectClass = 'aspect-[4/3]';

              if (isAllSix && idx === 0) {
                spanClass = 'md:col-span-2 lg:col-span-7';
                aspectClass = 'aspect-[16/10] lg:aspect-[16/10]';
              } else if (isAllSix && idx === 1) {
                spanClass = 'lg:col-span-5';
                aspectClass = 'aspect-[4/3] lg:aspect-[11.2/10]';
              } else if (isAllSix && (idx === 2 || idx === 3 || idx === 4)) {
                spanClass = 'lg:col-span-4';
                aspectClass = 'aspect-[4/4.2]';
              } else if (isAllSix && idx === 5) {
                spanClass = 'md:col-span-2 lg:col-span-12';
                aspectClass = 'aspect-[16/9] lg:aspect-[21/8]';
              } else if (filteredItems.length === 1) {
                spanClass = 'md:col-span-2 lg:col-span-12';
                aspectClass = 'aspect-[16/9] lg:aspect-[21/9]';
              } else if (filteredItems.length === 2) {
                spanClass = 'lg:col-span-6';
                aspectClass = item.aspect === 'portrait' ? 'aspect-[4/4.4]' : 'aspect-[4/3]';
              } else if (item.aspect === 'portrait') {
                aspectClass = 'aspect-[4/4.4]';
              }

              return (
                <figure
                  key={item.id}
                  className={`flex flex-col overflow-hidden border border-[#C6A56B]/18 bg-[#151311] p-2.5 transition-colors duration-300 hover:border-[#C6A56B]/70 ${spanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(filteredItems, idx)}
                    aria-label={`Open ${item.title} in full-screen lightbox`}
                    className="group flex h-full w-full cursor-pointer flex-col text-left"
                  >
                    <div className={`relative w-full overflow-hidden bg-[#090908] ${aspectClass}`}>
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.alt}
                        fallbackTitle={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.045]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-3 border border-[#E2CCA0]/0 transition-colors duration-300 group-hover:border-[#E2CCA0]/45"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border border-[#E2CCA0]/40 bg-[#0B0A09]/80 text-[#E2CCA0] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </div>

                    <figcaption className="flex flex-1 items-start justify-between gap-4 px-3 pt-5 pb-3 sm:px-4">
                      <div>
                        <p className="text-[11px] tracking-[0.08em] text-[#E2CCA0]">
                          <span>{item.category}</span>
                          <span aria-hidden="true" className="mx-2 text-[#C6A56B]/55">·</span>
                          <span className="text-[#F8F5EF]/62">
                            {item.source === 'client' ? 'Client Photo' : 'Preview Concept'}
                          </span>
                        </p>
                        <h3 className="mt-1.5 font-serif text-[21px] font-medium leading-snug text-[#FFFFFF] transition-colors duration-200 group-hover:text-[#E2CCA0] sm:text-[23px]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 max-w-[60ch] text-[13px] leading-relaxed text-[#F8F5EF]/70">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="hidden shrink-0 pt-1 font-serif text-sm italic text-[#C6A56B]/80 tabular-nums sm:inline">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </figcaption>
                  </button>
                </figure>
              );
            })}
          </div>
        )}

        {/* Archival Gallery Contact-Sheet (#gallery) */}
        <Reveal className="mt-24">
          <div
            id="gallery"
            className="scroll-mt-24 border-t border-[#C6A56B]/22 pt-16 sm:pt-20"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#E2CCA0] uppercase">
                  Curated Gallery
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#FFFFFF] sm:text-3xl">
                  Exhibition{' '}
                  <span className="font-normal italic text-[#E2CCA0]">Frame Archive</span>
                </h3>
              </div>
              <p className="text-xs tracking-[0.06em] text-[#F8F5EF]/64 tabular-nums">
                {items.length} frames · Select any plate for full-screen view
              </p>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {items.map((item, idx) => (
                <button
                  key={`gallery-${item.id}`}
                  type="button"
                  onClick={() => onOpenLightbox(items, idx)}
                  aria-label={`View gallery frame ${idx + 1}: ${item.title}`}
                  className="group flex w-full cursor-pointer flex-col border border-white/12 bg-[#151311] p-1.5 text-left transition-colors duration-200 hover:border-[#C6A56B]"
                >
                  <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#090908]">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.07]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-1 pt-2 pb-0.5 text-[10.5px] tracking-[0.1em] text-[#F8F5EF]/68 uppercase tabular-nums">
                    <span>Plate {String(idx + 1).padStart(2, '0')}</span>
                    <span className="text-[#C6A56B] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      View
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
