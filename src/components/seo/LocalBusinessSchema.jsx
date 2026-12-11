import { ASSETS } from '@/constants/assets';
import { siteConfig } from '@/constants/utsavya';

export default function LocalBusinessSchema() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EventPlanner',
    name: siteConfig.fullName,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}${ASSETS.hero.preWedding}`,
    logo: `${siteConfig.siteUrl}${ASSETS.logo.plum}`,
    email: siteConfig.email,
    telephone: '+91-6386848796',
    description:
      'Event management company in Hussainganj, Lucknow with 5+ years of experience. Weddings, Birthday Parties, Anniversaries, Baby Showers, Engagements, Mehendi, Sangeet, Cultural Events, Office Parties & Showroom Inaugurations.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hussainganj',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'City',
      name: 'Lucknow',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    sameAs: [siteConfig.socials.instagram, siteConfig.socials.justdial],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Event Management Services in Lucknow',
      itemListElement: siteConfig.occasionsList.map((occasion) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: `${occasion} Planning & Decor in Lucknow`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
