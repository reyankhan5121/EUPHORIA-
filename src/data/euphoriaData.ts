import type {
  ManagedSlotId,
  PortfolioCategory,
  PortfolioItem,
  ProcessStep,
  ServiceItem,
  TestimonialItem,
  WhyChooseItem,
} from '../types/event';

export const COMPANY_INFO = {
  name: 'EUPHORIA MANAGEMENT',
  displayName: 'Euphoria Management',
  category: 'Event Management Company',
  tagline: 'We create moments. You live the magic.',
  address:
    '5/8 Sukanta Pally, West Culvert Road, Dhandabag, Durgapur, West Bengal 713203, India.',
  cityLabel: 'Durgapur, West Bengal',
  phoneDisplay: '+91 85099 42334',
  phoneHref: 'tel:+918509942334',
  whatsappDigits: '918509942334',
  whatsappHref: 'https://wa.me/918509942334',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=5%2F8+Sukanta+Pally+West+Culvert+Road+Dhandabag+Durgapur+West+Bengal+713203+India',
  googleRating: 4.3,
  googleRatingDisplay: '4.3 / 5',
  googleReviewCount: 30,
} as const;

export const DEFAULT_MEDIA_ASSETS: Record<ManagedSlotId, { url: string; label: string; description: string }> = {
  hero: {
    url: '/src/assets/images/hero_wedding_fireworks_1796558229310.jpg',
    label: 'Hero Stage Backdrop',
    description: 'Wedding stage with crimson floral decorations and fireworks',
  },
  about: {
    url: '/src/assets/images/floral_event_entrance_1796558235542.jpg',
    label: 'About Feature Frame',
    description: 'Illuminated floral event entrance archway',
  },
  cta: {
    url: '/src/assets/images/wedding_yellow_aisle_1796558230530.jpg',
    label: 'Call-to-Action Backdrop',
    description: 'Wedding stage with golden floral aisle walkway',
  },
  'wedding-fireworks': {
    url: '/src/assets/images/hero_wedding_fireworks_1796558229310.jpg',
    label: 'Wedding Stage & Fireworks',
    description: 'Red floral wedding reception stage with cold-spark fireworks',
  },
  'wedding-aisle': {
    url: '/src/assets/images/wedding_yellow_aisle_1796558230530.jpg',
    label: 'Yellow Floral Wedding Aisle',
    description: 'Ceremonial wedding stage with yellow floral aisle arrangements',
  },
  'birthday-mushroom': {
    url: '/src/assets/images/birthday_mushroom_theme_1796558232145.jpg',
    label: 'Mushroom-Themed Birthday',
    description: 'Storybook mushroom-themed birthday stage decoration',
  },
  'festive-durga': {
    url: '/src/assets/images/festive_durga_puja_1796558233735.jpg',
    label: 'Durga Puja Installation',
    description: 'Traditional Bengali Durga Puja decorative installation',
  },
  'festive-ganesh': {
    url: '/src/assets/images/festive_ganesh_mandap_1796558234329.jpg',
    label: 'Ganesh Mandap Setup',
    description: 'Festive Ganesh decoration and brass lamp arrangement',
  },
  'entrance-floral': {
    url: '/src/assets/images/floral_event_entrance_1796558235542.jpg',
    label: 'Illuminated Floral Entrance',
    description: 'Nighttime illuminated floral tunnel and lantern walkway',
  },
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Weddings',
  'Birthday Celebrations',
  'Festive Decorations',
  'Corporate Events',
  'Theme Decorations',
  'Special Celebrations',
];

export const BASE_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'wedding-fireworks',
    slotId: 'wedding-fireworks',
    title: 'Crimson Floral Stage & Fireworks',
    subtitle: 'Reception stage with layered roses, ivory drapery, chandeliers, and spark fountains',
    category: 'Weddings',
    secondaryCategories: ['Special Celebrations'],
    imageUrl: DEFAULT_MEDIA_ASSETS['wedding-fireworks'].url,
    alt: 'Grand outdoor Indian wedding stage with crimson and ivory floral arches, chandeliers, and golden spark fountain fireworks at night',
    aspect: 'wide',
    source: 'preview',
  },
  {
    id: 'wedding-aisle',
    slotId: 'wedding-aisle',
    title: 'Marigold & Ivory Wedding Aisle',
    subtitle: 'Elevated golden walkway lined with yellow and white floral arrangements under fairy lights',
    category: 'Weddings',
    imageUrl: DEFAULT_MEDIA_ASSETS['wedding-aisle'].url,
    alt: 'Elegant Indian wedding stage framed by a yellow floral aisle, glass canopy fairy lights, and gold pillars at twilight',
    aspect: 'landscape',
    source: 'preview',
  },
  {
    id: 'festive-durga',
    slotId: 'festive-durga',
    title: 'Durga Puja Decorative Pandal',
    subtitle: 'Handcrafted ornamental archways, warm brass chandeliers, and cascading marigold garlands',
    category: 'Festive Decorations',
    secondaryCategories: ['Theme Decorations'],
    imageUrl: DEFAULT_MEDIA_ASSETS['festive-durga'].url,
    alt: 'Traditional Bengali Durga Puja decorative pandal arch illuminated with warm chandeliers and marigold floral garlands',
    aspect: 'portrait',
    source: 'preview',
  },
  {
    id: 'birthday-mushroom',
    slotId: 'birthday-mushroom',
    title: 'Storybook Mushroom Birthday Setup',
    subtitle: 'Sculpted mushroom stage installation with mossy botanical accents and organic balloon arch',
    category: 'Birthday Celebrations',
    secondaryCategories: ['Theme Decorations'],
    imageUrl: DEFAULT_MEDIA_ASSETS['birthday-mushroom'].url,
    alt: 'Colorful mushroom-themed birthday celebration stage with wooden arches, fairy lights, greenery, and muted balloon garland',
    aspect: 'landscape',
    source: 'preview',
  },
  {
    id: 'festive-ganesh',
    slotId: 'festive-ganesh',
    title: 'Ganesh Festive Mandap Arrangement',
    subtitle: 'Carved gold backdrop arch dressed in marigold, tuberose, red roses, and lit brass diyas',
    category: 'Festive Decorations',
    imageUrl: DEFAULT_MEDIA_ASSETS['festive-ganesh'].url,
    alt: 'Traditional Ganesh festive decoration with ornate gold lotus arch, cascading fresh floral garlands, and gleaming brass oil lamps',
    aspect: 'portrait',
    source: 'preview',
  },
  {
    id: 'entrance-floral',
    slotId: 'entrance-floral',
    title: 'Illuminated Floral Event Entrance',
    subtitle: 'Grand orchid and white rose welcome tunnel with hanging glass lanterns and fairy lights',
    category: 'Special Celebrations',
    secondaryCategories: ['Corporate Events', 'Weddings'],
    imageUrl: DEFAULT_MEDIA_ASSETS['entrance-floral'].url,
    alt: 'Illuminated nighttime grand floral event entrance tunnel featuring white orchids, fairy lights, and candle lanterns',
    aspect: 'landscape',
    source: 'preview',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'weddings',
    number: '01',
    title: 'Weddings',
    shortDescription:
      'End-to-end wedding planning, mandap styling, grand floral stages, pyrotechnics, and seamless ceremony coordination.',
    overview:
      'From intimate rituals to grand multi-day receptions in Durgapur and across West Bengal, we orchestrate every floral installation, lighting cue, vendor timeline, and guest touchpoint with calm precision.',
    inclusions: [
      'Complete wedding & reception stage design',
      'Fresh floral mandap, jaimala & aisle walkways',
      'Cold-spark fireworks & ambient evening lighting',
      'Dedicated on-ground coordination team',
    ],
    featured: true,
    slotId: 'wedding-fireworks',
    imageCropClass: 'object-center',
    motif: 'arch',
    portfolioCategory: 'Weddings',
  },
  {
    id: 'engagement-ceremonies',
    number: '02',
    title: 'Engagement Ceremonies',
    shortDescription:
      'Romantic ring-ceremony stages, illuminated welcome tunnels, floral backdrops, and refined guest seating.',
    overview:
      'Set an unforgettable tone for your journey together with tailored floral palettes, luminous entrance arches, ring-exchange staging, and thoughtful hospitality designed around your families.',
    inclusions: [
      'Custom ring-ceremony backdrop & couple seating',
      'Illuminated welcome archway & photo corners',
      'Warm chandelier & fairy-light canopies',
      'Music, audio & ritual schedule management',
    ],
    featured: true,
    slotId: 'wedding-aisle',
    imageCropClass: 'object-center',
    motif: 'rings',
    portfolioCategory: 'Weddings',
  },
  {
    id: 'corporate-events',
    number: '03',
    title: 'Corporate Events',
    shortDescription:
      'Executive galas, annual celebrations, milestone dinners, and brand showcases delivered on schedule.',
    overview:
      'We bring polished spatial design, dignified welcome entrances, audio-visual discipline, and hospitality coordination to corporate evenings so your leadership team can focus on guests and partners.',
    inclusions: [
      'Grand entrance styling & registration desks',
      'Stage fabrication, truss lighting & sound setup',
      'Formal banquet seating & table styling',
      'End-to-end run-of-show management',
    ],
    featured: true,
    slotId: 'entrance-floral',
    imageCropClass: 'object-center',
    motif: 'podium',
    portfolioCategory: 'Corporate Events',
  },
  {
    id: 'birthday-celebrations',
    number: '04',
    title: 'Birthday Celebrations',
    shortDescription:
      'Imaginative bespoke birthday stages, sculptural props, balloon artistry, and joyful family-friendly layouts.',
    overview:
      'Whether marking a first birthday, a milestone decade, or an intimate dinner gathering, our designers craft distinctive backdrops, custom themes, and effortless hosting from welcome to cake cutting.',
    inclusions: [
      'Custom theme backdrops & sculpted stage props',
      'Organic balloon garlands & warm lighting',
      'Cake table styling & portrait zones',
      'Entertainment & catering coordination',
    ],
    featured: true,
    slotId: 'birthday-mushroom',
    imageCropClass: 'object-center',
    motif: 'balloon',
    portfolioCategory: 'Birthday Celebrations',
  },
  {
    id: 'theme-parties',
    number: '05',
    title: 'Theme Parties',
    shortDescription:
      'Cohesive themed environments transforming halls and lawns with handcrafted installations and festive artistry.',
    overview:
      'Every celebration becomes a world of its own when props, color stories, lighting temperatures, and decorative textures work in harmony. We design culturally rich festive themes and contemporary private soirées.',
    inclusions: [
      'Original concept boards & spatial layouts',
      'Handcrafted architectural & cultural installations',
      'Coordinated table linen, floral & lighting cues',
      'Festive pandal & ceremonial mandap styling',
    ],
    featured: true,
    slotId: 'festive-durga',
    imageCropClass: 'object-top',
    motif: 'lantern',
    portfolioCategory: 'Theme Decorations',
  },
  {
    id: 'anniversary-celebrations',
    number: '06',
    title: 'Anniversary Celebrations',
    shortDescription:
      'Intimate silver, golden, and milestone anniversaries graced with fresh blooms, warm lamps, and serene elegance.',
    overview:
      'Honor years of shared memories with understated beauty—traditional marigold and rose garlands, warm brass lighting, tasteful dining atmospheres, and smooth family hospitality.',
    inclusions: [
      'Warm floral & brass lamp ceremonial setups',
      'Curated memory displays & welcome signage',
      'Dining ambiance & lounge seating arrangements',
      'Attentive guest assistance throughout the evening',
    ],
    featured: true,
    slotId: 'festive-ganesh',
    imageCropClass: 'object-center',
    motif: 'wreath',
    portfolioCategory: 'Special Celebrations',
  },
  {
    id: 'corporate-conferences',
    number: '07',
    title: 'Corporate Conferences',
    shortDescription:
      'Structured stage logistics, delegate seating, sound clarity, and crisp hospitality for seminars and town halls.',
    overview:
      'Dependable planning for business conferences, training summits, and stakeholder meets—ensuring clear sightlines, punctual transitions, clean branding panels, and efficient refreshment breaks.',
    inclusions: [
      'Conference podium, backdrop & presentation screens',
      'Theatre or classroom seating arrangement',
      'Microphone, PA & technical support staff',
      'Tea, lunch & delegate welcome management',
    ],
    featured: false,
    motif: 'stage',
    portfolioCategory: 'Corporate Events',
  },
  {
    id: 'baby-showers',
    number: '08',
    title: 'Baby Showers',
    shortDescription:
      'Warm, tender Sadh and baby shower gatherings adorned with soft florals, delicate drapery, and welcoming spaces.',
    overview:
      'Celebrate new beginnings with soothing color palettes, gentle botanical styling, comfortable family seating, and attentive service rooted in warmth and tradition.',
    inclusions: [
      'Soft pastel or traditional floral backdrop styling',
      'Comfortable throne chair & family photo setup',
      'Welcome table, favor display & gentle lighting',
      'Hospitality & catering coordination',
    ],
    featured: false,
    motif: 'cradle',
    portfolioCategory: 'Special Celebrations',
  },
  {
    id: 'catering-management',
    number: '09',
    title: 'Catering Management',
    shortDescription:
      'Thoughtfully curated menus, refined buffet presentation, hygienic service counters, and courteous serving staff.',
    overview:
      'Great hospitality centers around the table. We coordinate multi-cuisine menus, live counters, neat chafing displays, and polite uniformed staff tailored to the scale and rhythm of your occasion.',
    inclusions: [
      'Traditional Bengali & multi-cuisine menu planning',
      'Styled buffet lines & beverage station setups',
      'Courteous, coordinated service personnel',
      'Timely replenishment & clean dining turnover',
    ],
    featured: false,
    motif: 'banquet',
    portfolioCategory: 'Special Celebrations',
  },
  {
    id: 'childrens-parties',
    number: '10',
    title: "Children's Parties",
    shortDescription:
      'Playful, safe, storybook-inspired decorations and well-managed activity zones built to delight young guests.',
    overview:
      'Vibrant imagination paired with dependable supervision—we craft enchanting children’s stages, engaging activity corners, and kid-friendly dining layouts parents can relax inside.',
    inclusions: [
      'Storybook themes & charming prop installations',
      'Safe, clutter-free activity & game spaces',
      'Custom dessert & snack counter styling',
      'Structured host & entertainment pacing',
    ],
    featured: false,
    motif: 'botanical',
    portfolioCategory: 'Birthday Celebrations',
  },
  {
    id: 'retirement-parties',
    number: '11',
    title: 'Retirement Parties',
    shortDescription:
      'Dignified farewell evenings honoring careers of dedication with graceful decor, speeches, and warm dining.',
    overview:
      'Create a heartfelt tribute for respected colleagues and loved ones with classic champagne-and-ivory styling, clear audio for tributes, curated photo walls, and seamless dinner hospitality.',
    inclusions: [
      'Tasteful stage & tribute backdrop setup',
      'Clear audio-visual setup for speeches & slideshows',
      'Formal reception & seated dinner planning',
      'Dedicated team supporting hosts & honorees',
    ],
    featured: false,
    motif: 'laurel',
    portfolioCategory: 'Special Celebrations',
  },
  {
    id: 'school-events',
    number: '12',
    title: 'School Events',
    shortDescription:
      'Organized annual functions, cultural days, prize ceremonies, and campus celebrations executed with discipline.',
    overview:
      'From expansive stage setups and ceremonial welcome arches to structured seating and crisp sound systems, we partner with schools and colleges to deliver smooth, memorable campus events.',
    inclusions: [
      'Annual day stage, lighting & audio production',
      'Welcome arches & ceremonial lamp arrangements',
      'Student, parent & chief-guest seating plans',
      'Disciplined backstage & timeline support',
    ],
    featured: false,
    motif: 'crest',
    portfolioCategory: 'Corporate Events',
  },
];

export const ALL_SERVICES_ORDERED: ServiceItem[] = [...SERVICES].sort(
  (a, b) => Number(a.number) - Number(b.number)
);

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Creativity',
    description: 'Beautiful ideas and unique event concepts.',
    icon: 'compass',
  },
  {
    number: '02',
    title: 'Attention to Detail',
    description: 'Thoughtful planning and carefully coordinated decorations.',
    icon: 'layers',
  },
  {
    number: '03',
    title: 'Professional Management',
    description: 'Organized event coordination and execution.',
    icon: 'shield',
  },
  {
    number: '04',
    title: 'Memorable Experiences',
    description: 'Making celebrations special for every client.',
    icon: 'award',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understanding your ideas, requirements and expectations.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Creating a personalized event concept.',
  },
  {
    number: '03',
    title: 'Execute',
    description: 'Coordinating decorations and event arrangements.',
  },
  {
    number: '04',
    title: 'Celebrate',
    description: 'You enjoy your special occasion while we manage the details.',
  },
];

// Verbatim genuine Google review excerpts — no invented reviewer names
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    quote:
      'Thank you Team Euphoria for making my event memorable. Your team and your hard work shows in every part of my event.',
    label: 'Google Review Excerpt · 01',
  },
  {
    id: 'review-2',
    quote:
      'Everything was handled professionally and efficiently. The decoration, coordination and overall management were outstanding.',
    label: 'Google Review Excerpt · 02',
  },
  {
    id: 'review-3',
    quote:
      'The staff members were cooperative, courteous and always ready to assist. Their workmanship and dedication exceeded my expectations.',
    label: 'Google Review Excerpt · 03',
  },
];

export const GUEST_COUNT_OPTIONS = [
  'Under 50 guests',
  '50 – 150 guests',
  '150 – 300 guests',
  '300 – 500 guests',
  '500+ guests',
];
