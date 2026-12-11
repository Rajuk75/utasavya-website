import localFont from 'next/font/local';
import 'lenis/dist/lenis.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import SmoothScroll from '@/components/motion/SmoothScroll';
import LocalBusinessSchema from '@/components/seo/LocalBusinessSchema';
import { ASSETS } from '@/constants/assets';
import { siteConfig } from '@/constants/utsavya';
import './globals.css';

const display = localFont({
  src: [
    { path: './fonts/playfair-latin.woff2', weight: '400 900', style: 'normal' },
    { path: './fonts/playfair-italic-latin.woff2', weight: '400 900', style: 'italic' },
  ],
  variable: '--font-serif',
  display: 'swap',
});
const body = localFont({
  src: './fonts/manrope-latin.woff2',
  weight: '200 800',
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: 'Utsavya Celebrations | Event Management in Hussainganj, Lucknow',
    template: '%s | Utsavya Celebrations Lucknow',
  },
  description:
    'Open 24 hrs event planner in Hussainganj, Lucknow. Wedding, Birthday Party, Anniversary, Baby Shower, Engagement, Naming Ceremony, Mehendi, Sangeet, Cultural Events, Office Party & Showroom Inauguration.',
  keywords: [
    'event management in Lucknow',
    'event planner in Hussainganj Lucknow',
    'wedding planner Lucknow',
    'birthday party organiser Lucknow',
    'mehendi sangeet decor Lucknow',
    'anniversary baby shower planner Lucknow',
    'office party showroom inauguration Lucknow',
    'Utsavya Celebrations',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Utsavya Celebrations | Event Management in Hussainganj, Lucknow',
    description:
      '5+ years crafting weddings, birthdays, anniversaries, cultural & corporate events across Lucknow. Open 24 hours.',
    url: siteConfig.siteUrl,
    siteName: 'Utsavya Celebrations',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: ASSETS.hero.preWedding,
        width: 1200,
        height: 675,
        alt: 'Utsavya Celebrations — Event Management in Lucknow',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Utsavya Celebrations | Event Management in Lucknow',
    description:
      'Weddings, birthdays, mehendi, sangeet, and private celebrations in Hussainganj, Lucknow.',
    images: [ASSETS.hero.preWedding],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-[#FDF8EC] text-[#241A24]">
        <LocalBusinessSchema />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <SmoothScroll>
          <main id="main-content">{children}</main>
        </SmoothScroll>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
