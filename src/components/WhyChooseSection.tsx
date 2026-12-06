import { Award, Compass, Layers, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/euphoriaData';
import type { WhyChooseItem } from '../types/event';
import { GoldOrnamentRule, Reveal } from './MotionPrimitives';

function PillarIcon({ icon }: { icon: WhyChooseItem['icon'] }) {
  const cls = 'h-4 w-4 text-[#7D602B]';
  switch (icon) {
    case 'compass':
      return <Compass className={cls} strokeWidth={1.4} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.4} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.4} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} strokeWidth={1.4} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="scroll-mt-16 bg-[#F8F5EF] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#7D602B] uppercase tabular-nums">
              Chapter 04 · Why Choose Euphoria Management
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.45rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111111]">
              The Difference Is in the{' '}
              <span className="font-normal italic text-[#7D602B]">Details.</span>
            </h2>
            <GoldOrnamentRule className="mt-6" />
          </div>
          <p className="text-[14.5px] leading-[1.82] text-[#554F47] lg:col-span-5">
            Every floral garland, lighting angle, and timeline handover is overseen with
            calm discipline so your hosts and guests experience effortless celebration.
          </p>
        </Reveal>

        {/* Open architectural columns separated by fine hairlines (whitespace over boxes) */}
        <div className="mt-16 grid grid-cols-1 border-y border-[#111111]/14 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#111111]/14">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <Reveal
              key={item.number}
              delay={idx * 0.06}
              className={`group flex flex-col justify-between py-10 transition-colors duration-300 hover:bg-[#FFFFFF]/65 sm:px-7 lg:py-12 ${
                idx === 0 ? 'lg:pl-2 lg:pr-8' : idx === 3 ? 'lg:pl-8 lg:pr-2' : 'lg:px-8'
              } ${idx < WHY_CHOOSE_ITEMS.length - 1 ? 'border-b border-[#111111]/12 sm:border-b lg:border-b-0' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-[42px] leading-none font-normal italic text-[#C6A56B] tabular-nums transition-colors duration-200 group-hover:text-[#7D602B]">
                    {item.number}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A56B]/45 bg-[#FFFFFF] transition-colors duration-200 group-hover:border-[#7D602B]">
                    <PillarIcon icon={item.icon} />
                  </span>
                </div>

                <h3 className="mt-8 font-serif text-[24px] font-medium leading-snug text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-3.5 text-[14px] leading-[1.8] text-[#554F47]">
                  {item.description}
                </p>
              </div>

              <div className="mt-10 flex items-center gap-2" aria-hidden="true">
                <span className="h-1 w-1 rotate-45 bg-[#C6A56B]" />
                <span className="h-px w-8 bg-[#C6A56B]/60 transition-all duration-300 group-hover:w-16 group-hover:bg-[#7D602B]" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
