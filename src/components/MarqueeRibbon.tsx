const RIBBON_ITEMS = [
  'Weddings & Receptions',
  'Engagement Ceremonies',
  'Corporate Events & Conferences',
  'Birthday Celebrations',
  'Durga Puja & Festive Installations',
  'Theme Parties',
  'Catering Management',
  'Anniversary Celebrations',
  'Durgapur, West Bengal',
];

export function MarqueeRibbon() {
  const sequence = [...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <div
      aria-label="Signature event disciplines"
      className="marquee-wrapper overflow-hidden border-y border-[#C6A56B]/22 bg-[#0B0A09] py-3.5 text-[#E2CCA0]/90"
    >
      <div className="animate-editorial-marquee items-center">
        {sequence.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            <span className="px-6 font-serif text-[13px] italic tracking-[0.06em] sm:text-sm">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-1 w-1 rotate-45 bg-[#C6A56B]/70"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
