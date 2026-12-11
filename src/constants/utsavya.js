import { ASSETS } from './assets';

export const siteConfig = {
  name: 'Utsavya.',
  fullName: 'Utsavya Celebrations',
  city: 'Hussainganj, Lucknow',
  hours: 'Open 24 Hours',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://utsavyacelebrations.com',
  email: 'Utsavyacelebrations@gmail.com',
  phones: [
    { display: '+91 63868 48796', raw: '916386848796' },
  ],
  socials: {
    instagram: 'https://www.instagram.com/celebration.utsavya?dmpr=cjZubmZubHdmdzJv',
    justdial: 'https://jsdl.in/RSL-YAN1796980870',
  },
  occasionsList: [
    'Wedding',
    'Birthday Party',
    'Anniversary',
    'Baby Shower',
    'Engagement',
    'Naming Ceremony',
    'Mehendi Ceremony',
    'Cultural Events',
    'Office Party',
    'Bachelorette Party',
    'Sangeet Ceremony',
    'Showroom Inauguration',
  ],
  tagline:
    'Thoughtfully crafted weddings, pre-wedding rituals, private celebrations and community gatherings across Lucknow.',
};

// Editable target date for the live countdown (ISO format with IST offset).
// If the date is in the past, the countdown automatically switches to fallbackMessage.
export const countdownConfig = {
  eyebrow: 'UPCOMING CELEBRATION SEASON',
  heading: 'Auspicious Lucknow Dates',
  italicWord: 'filling fast',
  targetDate: '2026-11-15T18:00:00+05:30',
  fallbackMessage: 'Bookings open',
  ctaLabel: 'Book your date',
};

export const heroSlides = [
  {
    id: 'haldi-mehendi',
    image: ASSETS.hero.haldiMehendi,
    eyebrow: 'HALDI & MEHENDI',
    line1: 'Sunlit courtyards,',
    line2: 'joyful rituals.',
    subtitle:
      'Marigold canopies, folk melodies, and relaxed daytime setups crafted in Lucknow.',
  },
  {
    id: 'pre-wedding',
    image: ASSETS.hero.preWedding,
    eyebrow: 'PRE-WEDDING CELEBRATIONS',
    line1: 'Your story,',
    line2: 'beautifully staged.',
    subtitle:
      'Mirror-aisle walkways, floral installations, and warm intimate evenings.',
  },
  {
    id: 'sangeet-mandap',
    image: ASSETS.hero.sangeetMandap,
    eyebrow: 'SANGEET & MANDAP',
    line1: 'Sacred vows,',
    line2: 'timeless craft.',
    subtitle:
      'Custom mandaps, acoustic lighting, and seamless family coordination.',
  },
  {
    id: 'post-wedding',
    image: ASSETS.hero.postWedding,
    eyebrow: 'POST-WEDDING RECEPTIONS',
    line1: 'Candlelit dinners,',
    line2: 'lasting warmth.',
    subtitle:
      'Refined reception table-scapes and gracious hospitality for every guest.',
  },
  {
    id: 'private-celebration',
    image: ASSETS.hero.privateCelebration,
    eyebrow: 'PRIVATE CELEBRATIONS',
    line1: 'Every milestone,',
    line2: 'felt deeply.',
    subtitle:
      'Milestone birthdays, anniversaries, and family gatherings designed around you.',
  },
];

export const celebrationFolders = [
  {
    id: 'pre-wedding',
    slug: 'Pre-wedding',
    title: 'Pre-wedding events',
    shortDesc: 'Roka, Haldi, Mehendi, and Sangeet nights styled around your home or venue.',
    cover: ASSETS.folders.preWeddingCover,
    photos: [
      {
        src: ASSETS.gallery.haldi,
        caption: 'Courtyard haldi set-up with fresh marigold & brass urlis',
      },
      {
        src: ASSETS.gallery.mehendi,
        caption: 'Sunlit mehendi lawn lounge with floral seating',
      },
      {
        src: ASSETS.gallery.sangeet,
        caption: 'Warm chandelier-lit sangeet stage & dance floor',
      },
      {
        src: ASSETS.gallery.mirrorAisle,
        caption: 'Open-sky mirror aisle walkway for pre-wedding entries',
      },
    ],
  },
  {
    id: 'post-wedding',
    slug: 'Post-wedding',
    title: 'Post-wedding events',
    shortDesc: 'Grand receptions, walima dinners, and blessing ceremonies with effortless flow.',
    cover: ASSETS.folders.postWeddingCover,
    photos: [
      {
        src: ASSETS.gallery.dining,
        caption: 'Candlelit reception long-table florals & glassware',
      },
      {
        src: ASSETS.gallery.mandapHall,
        caption: 'Royal indoor reception stage & floral backdrop',
      },
      {
        src: ASSETS.gallery.courtyard,
        caption: 'Heritage courtyard mandap & blessing mandapam',
      },
      {
        src: ASSETS.gallery.arch,
        caption: 'Floral arrival arch over reflective water aisle',
      },
    ],
  },
  {
    id: 'private',
    slug: 'Private celebrations',
    title: 'Private celebrations',
    shortDesc: 'Milestone birthdays, anniversaries, and intimate family soirées in Lucknow.',
    cover: ASSETS.folders.privateCover,
    photos: [
      {
        src: ASSETS.gallery.birthday,
        caption: 'Aangan milestone birthday dinner under warm fairy lights',
      },
      {
        src: ASSETS.gallery.dining,
        caption: 'Curated anniversary table styling & floral runners',
      },
      {
        src: ASSETS.gallery.mehendi,
        caption: 'Garden high-tea & daytime family celebration',
      },
    ],
  },
  {
    id: 'charity',
    slug: 'Charity events',
    title: 'Charity events',
    shortDesc: 'Community galas, cultural fundraisers, and purposeful public gatherings.',
    cover: ASSETS.folders.charityCover,
    photos: [
      {
        src: ASSETS.gallery.arch,
        caption: 'Welcoming floral entrance for community gala evening',
      },
      {
        src: ASSETS.gallery.mandapHall,
        caption: 'Evening auditorium & stage lighting arrangement',
      },
      {
        src: ASSETS.gallery.courtyard,
        caption: 'Open-air courtyard cultural gathering & seating',
      },
    ],
  },
];

export const packagesData = [
  {
    id: 'classic',
    name: 'Classic',
    price: '₹18,500',
    subtitle: 'Essential decor for intimate home & venue setups',
    theme: 'classic', // #F4EBDA
    items: [
      'Basic backdrop',
      'Main gate decor',
      'Single seating',
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    price: '₹24,000',
    subtitle: 'Themed decor, seating & family entertainment',
    theme: 'gold', // #EED185
    items: [
      'Theme backdrop',
      'Ambience decor',
      'Main seating',
      'Gadda / chair (25)',
      'Main gate decor',
      'Single seating',
      'Gate decor',
      'Selfie props',
      'Entertainment (DJ, host, choreographer)',
    ],
  },
  {
    id: 'diamond',
    name: 'Diamond',
    price: '₹42,000',
    subtitle: 'Complete custom celebration, return gifts & coverage',
    theme: 'diamond', // #541A55 with white text
    items: [
      'Custom backdrop',
      'Ambience decor',
      'Main seating',
      'Gadda / chair (50)',
      'Main gate decor',
      'Single seating',
      'Gate decor',
      'Selfie booth',
      'Entertainment (DJ, host, choreographer)',
      'Return gifts (50)',
      'Management volunteers',
      'Photography / videography',
    ],
  },
];

export const realMomentsStrip = [
  { src: ASSETS.gallery.haldi, alt: 'Courtyard haldi setup in Lucknow' },
  { src: ASSETS.gallery.mirrorAisle, alt: 'Mirror aisle floral wedding entry' },
  { src: ASSETS.gallery.sangeet, alt: 'Sangeet night lighting and stage' },
  { src: ASSETS.gallery.mehendi, alt: 'Daytime mehendi lawn decor' },
  { src: ASSETS.gallery.dining, alt: 'Candlelit reception table setting' },
  { src: ASSETS.gallery.courtyard, alt: 'Heritage courtyard mandap' },
  { src: ASSETS.gallery.birthday, alt: 'Private family celebration aangan' },
];

export const homeTestimonial = {
  quote:
    'Utsavya handled every ritual, flower, and guest arrival in Lucknow with such calm warmth that our entire family could actually enjoy the wedding.',
  author: 'Shruti & Raghav Mishra',
  event: '3-Day Wedding · Gomti Nagar, Lucknow',
};

export const foundersData = [
  {
    role: 'Founder',
    name: 'Aarav Verma',
    experience: '8+ Years · Design & Production',
    bio: 'Leads spatial design, floral architecture, and vendor craftsmanship across every Utsavya celebration. Known for turning open lawns and heritage courtyards in Lucknow into serene, deeply personal settings.',
    photo: null,
    socialLabel: 'Instagram',
    socialHref: 'https://www.instagram.com/celebration.utsavya?dmpr=cjZubmZubHdmdzJv',
  },
  {
    role: 'Co-founder',
    name: 'Ananya Kapoor',
    experience: '6+ Years · Hospitality & Rituals',
    bio: 'Heads family coordination, ritual timelines, and guest hospitality. Ensures elders, cousins, and out-of-town guests feel effortlessly cared for from the first welcome tilak to the final bidai.',
    photo: null,
    socialLabel: 'LinkedIn',
    socialHref: 'https://linkedin.com',
  },
];

export const approachDetails = [
  {
    title: 'Decor with a personal touch',
    desc: 'We design the setting around your home, Lucknow venue, and family rituals — from genda-draped haldi corners to mirror-aisle mandaps.',
    photo: ASSETS.gallery.haldi,
    cardBg: 'bg-[#FFEAD5]',
  },
  {
    title: 'Entertainment for the whole family',
    desc: 'We bring hosts, DJs, folk artists, and choreographers into the plan, leaving room for a cousin’s solo or family performances.',
    photo: ASSETS.gallery.sangeet,
    cardBg: 'bg-[#E7D8FF]',
  },
  {
    title: 'Rituals, gifts and keepsakes',
    desc: 'Mehendi setups, pooja thalis, varmala timing, and personalised return favours are woven into the schedule from day one.',
    photo: ASSETS.gallery.mehendi,
    cardBg: 'bg-[#D6F5E3]',
  },
  {
    title: 'Seamless caterer coordination',
    desc: 'Your chosen caterer leads the menu while we align decor layouts, buffet flow, lighting, and service timings around them.',
    photo: ASSETS.gallery.dining,
    cardBg: 'bg-[#F4EBDA]',
  },
  {
    title: 'Warm guest hospitality',
    desc: 'Station & airport pickups in Lucknow, room hampers, and on-ground helpdesks so your family never has to field logistics calls.',
    photo: ASSETS.gallery.courtyard,
    cardBg: 'bg-[#EED185]/65',
  },
];

export const aboutNumbers = [
  { value: '120+', label: 'Events Completed' },
  { value: '95+', label: 'Happy Families' },
  { value: '5+ Years', label: 'Crafting Celebrations in Lucknow' },
];

export const addOnItems = [
  {
    title: 'Mirror entry',
    desc: 'A grand reflective glass walkway lined with florals and candles under the open sky for an unforgettable bridal or couple entry.',
    photo: ASSETS.gallery.mirrorAisle,
  },
  {
    title: 'Flower shower',
    desc: 'Fresh rose and mogra petal showers timed with live music and family blessings for your varmala or grand arrival.',
    photo: ASSETS.gallery.arch,
  },
  {
    title: 'Reel shooting',
    desc: 'Dedicated candid reel creators capturing trend-ready transitions, family reactions, and behind-the-scenes joy.',
    photo: ASSETS.gallery.sangeet,
  },
  {
    title: 'Arti entry',
    desc: 'Warm traditional diyas, brass thalis, and ceremonial welcoming rituals arranged gracefully for your family entrance.',
    photo: ASSETS.gallery.haldi,
  },
];
