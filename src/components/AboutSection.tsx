import { COMPANY_INFO } from '../data/euphoriaData';
import { GoldOrnamentRule, Reveal } from './MotionPrimitives';
import { ResilientImage } from './ResilientImage';

interface AboutSectionProps {
  imageUrl: string;
  secondaryImageUrl: string;
  isClientPhoto: boolean;
}

export function AboutSection({
  imageUrl,
  secondaryImageUrl,
  isClientPhoto,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-[#F8F5EF] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial narrative column */}
          <Reveal className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#7D602B] uppercase tabular-nums">
                Chapter 01 · About Us
              </p>

              <h2 className="mt-5 font-serif text-[clamp(2.15rem,3.6vw,3.45rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111111]">
                We Turn Your Moments Into{' '}
                <span className="font-normal italic text-[#7D602B]">Memories.</span>
              </h2>

              <GoldOrnamentRule className="mt-7" />

              <p className="mt-8 max-w-[58ch] text-[15.5px] leading-[1.88] text-[#2F2A24] sm:text-[16px]">
                At Euphoria Management, we believe every celebration tells a story. Our
                passion for creativity, beautiful decorations and thoughtful event planning
                helps transform special occasions into unforgettable experiences.
              </p>

              <p className="mt-5 max-w-[58ch] text-[15px] leading-[1.88] text-[#554F47]">
                From weddings and corporate gatherings to birthdays and festive
                celebrations, we bring your vision to life with dedication and attention
                to detail.
              </p>
            </div>

            <div className="mt-12 pt-8">
              <div className="border-y border-[#111111]/12 py-6">
                <p className="font-serif text-[22px] leading-snug italic text-[#111111] sm:text-2xl">
                  &ldquo;{COMPANY_INFO.tagline}&rdquo;
                </p>
                <p className="mt-2 text-[11px] tracking-[0.18em] text-[#7D602B] uppercase">
                  Durgapur · West Bengal
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-3 divide-x divide-[#111111]/12">
                <div className="pr-4 sm:pr-6">
                  <dt className="text-[11px] tracking-[0.06em] text-[#554F47] uppercase">
                    Rating
                  </dt>
                  <dd className="mt-2 font-serif text-3xl font-medium leading-none text-[#111111] tabular-nums sm:text-[38px]">
                    4.3<span className="text-lg font-normal text-[#7D602B]">/5</span>
                  </dd>
                </div>
                <div className="px-4 sm:px-6">
                  <dt className="text-[11px] tracking-[0.06em] text-[#554F47] uppercase">
                    Reviews
                  </dt>
                  <dd className="mt-2 font-serif text-3xl font-medium leading-none text-[#111111] tabular-nums sm:text-[38px]">
                    {COMPANY_INFO.googleReviewCount}
                  </dd>
                </div>
                <div className="pl-4 sm:pl-6">
                  <dt className="text-[11px] tracking-[0.06em] text-[#554F47] uppercase">
                    Services
                  </dt>
                  <dd className="mt-2 font-serif text-3xl font-medium leading-none text-[#111111] tabular-nums sm:text-[38px]">
                    12
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          {/* Editorial diptych photograph showcase */}
          <Reveal delay={0.12} className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 lg:pb-10 lg:pl-8">
              {/* Architectural offset champagne-gold frame behind primary plate */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-0 bottom-14 left-12 hidden border border-[#C6A56B]/45 lg:block"
              />

              {/* Primary framed vertical/editorial photograph */}
              <figure className="relative z-10 overflow-hidden border border-[#111111]/12 bg-[#FFFFFF] p-2.5 shadow-[0_24px_60px_-28px_rgba(17,17,17,0.22)] sm:p-3.5 lg:mr-4 lg:h-full">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111111] lg:aspect-auto lg:h-full lg:min-h-[500px]">
                  <ResilientImage
                    src={imageUrl}
                    alt="Illuminated white orchid and rose event entrance archway lined with glowing glass lanterns"
                    fallbackTitle="Signature Entrance Styling"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </figure>

              {/* Matted overlapping detail inset plate on desktop */}
              <div className="relative z-20 hidden w-[44%] overflow-hidden border border-[#111111]/12 bg-[#F8F5EF] p-2 shadow-[0_20px_50px_-20px_rgba(17,17,17,0.38)] lg:absolute lg:bottom-0 lg:left-0 lg:block">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                  <ResilientImage
                    src={secondaryImageUrl}
                    alt="Yellow floral wedding aisle detail beneath fairy lights"
                    fallbackTitle="Floral Aisle Detail"
                    className="h-full w-full object-cover object-bottom"
                  />
                </div>
              </div>
            </div>

            <figcaption className="mt-4 flex items-center justify-between text-xs text-[#554F47] lg:pl-8">
              <span>Illuminated Floral Entrance &amp; Aisle Styling</span>
              <span className="italic font-serif text-[13px] text-[#7D602B]">
                {isClientPhoto ? 'Client Photograph' : 'Illustrative Preview'}
              </span>
            </figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
