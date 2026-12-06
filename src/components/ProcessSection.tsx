import { PROCESS_STEPS } from '../data/euphoriaData';
import { GoldOrnamentRule, Reveal } from './MotionPrimitives';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-16 border-b border-[#111111]/10 bg-[#EDE5D9] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#7D602B] uppercase tabular-nums">
              Chapter 05 · Our Event Planning Process
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.45rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#111111]">
              From First Conversation to{' '}
              <span className="font-normal italic text-[#7D602B]">Final Applause.</span>
            </h2>
            <GoldOrnamentRule className="mt-6" />
          </div>
          <p className="max-w-sm text-[14px] leading-[1.8] text-[#4C463E]">
            Four deliberate stages designed to bring clarity, artistry, and peace of mind
            to your entire celebration.
          </p>
        </Reveal>

        <ol className="relative mt-20 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Continuous champagne-gold hairline timeline on desktop */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[21px] right-4 left-4 hidden h-px bg-[#C6A56B]/65 lg:block"
          />

          {PROCESS_STEPS.map((step, idx) => (
            <li key={step.number} className="relative">
              <Reveal delay={idx * 0.07} className="group flex flex-col">
                <div className="relative z-10 flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 rotate-45 items-center justify-center border border-[#C6A56B] bg-[#111111] transition-colors duration-200 group-hover:bg-[#7D602B]">
                    <span className="-rotate-45 font-serif text-xs font-medium tracking-wider text-[#E2CCA0] tabular-nums">
                      {step.number}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-[#111111]/16 lg:hidden"
                  />
                </div>

                <h3 className="mt-8 font-serif text-[25px] font-medium text-[#111111]">
                  <span className="font-normal italic text-[#7D602B] tabular-nums">
                    {step.number}
                  </span>
                  <span className="mx-2 font-light text-[#C6A56B]">—</span>
                  <span>{step.title}</span>
                </h3>

                <p className="mt-3.5 max-w-[28ch] text-[14.5px] leading-[1.8] text-[#4C463E]">
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
