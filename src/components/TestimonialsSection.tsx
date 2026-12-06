import { COMPANY_INFO, TESTIMONIALS } from '../data/euphoriaData';
import { GoldOrnamentRule, Reveal } from './MotionPrimitives';

function GoldStarRating({ rating }: { rating: number }) {
  return (
    <div
      className="inline-flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const fillPercent = Math.max(0, Math.min(1, rating - (starIndex - 1))) * 100;
        const gradId = `gold-star-${starIndex}`;
        return (
          <svg
            key={starIndex}
            viewBox="0 0 20 20"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset={`${fillPercent}%`} stopColor="#C6A56B" />
                <stop offset={`${fillPercent}%`} stopColor="#E4D9C7" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#${gradId})`}
              d="M10 1.5l2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.52 4.9 17.2l.97-5.68L1.75 7.5l5.7-.83L10 1.5z"
            />
          </svg>
        );
      })}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-16 bg-[#FFFFFF] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading + double-bordered editorial Google rating seal */}
        <Reveal className="flex flex-col justify-between gap-8 pb-12 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#7D602B] uppercase tabular-nums">
              Chapter 06 · Customer Testimonials
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.45rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111111]">
              What Our{' '}
              <span className="font-normal italic text-[#7D602B]">Clients Say.</span>
            </h2>
            <GoldOrnamentRule className="mt-6" />
          </div>

          <div className="border border-[#C6A56B]/55 bg-[#F8F5EF] p-1.5">
            <div className="flex items-center gap-6 border border-[#C6A56B]/30 px-6 py-4">
              <div>
                <p className="font-serif text-[34px] font-medium leading-none text-[#111111] tabular-nums">
                  4.3 <span className="text-lg font-normal text-[#7D602B]">/ 5</span>
                </p>
                <p className="mt-1.5 text-[11px] tracking-[0.12em] text-[#554F47] uppercase">
                  Google Rating
                </p>
              </div>
              <div className="h-11 w-px bg-[#C6A56B]/35" aria-hidden="true" />
              <div>
                <GoldStarRating rating={COMPANY_INFO.googleRating} />
                <p className="mt-2 text-xs font-medium tracking-[0.03em] text-[#111111] tabular-nums">
                  {COMPANY_INFO.googleReviewCount} Google Reviews
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Exact 3 verbatim genuine review excerpts — zero invented names */}
        <div className="grid grid-cols-1 gap-8 border-t border-[#111111]/14 pt-12 lg:grid-cols-3 lg:gap-9">
          {TESTIMONIALS.map((review, idx) => (
            <Reveal key={review.id} delay={idx * 0.07} className="flex">
              <figure className="flex w-full flex-col justify-between border-y border-[#C6A56B]/45 bg-[#F8F5EF]/75 px-8 py-10 transition-colors duration-300 hover:bg-[#F8F5EF] sm:px-9 sm:py-11">
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-serif text-6xl leading-[0.7] text-[#C6A56B]"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-5 font-serif text-[20px] leading-[1.68] font-normal text-[#111111]">
                    {review.quote}
                  </blockquote>
                </div>

                <figcaption className="mt-10 flex items-center justify-between border-t border-[#111111]/10 pt-5 text-[11.5px] tracking-[0.04em] text-[#554F47]">
                  <span className="tabular-nums">{review.label}</span>
                  <span className="font-serif text-[13px] italic text-[#7D602B]">
                    Verified Excerpt
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
