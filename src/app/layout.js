import localFont from 'next/font/local';
import 'lenis/dist/lenis.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import SmoothScroll from '@/components/motion/SmoothScroll';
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
  title: {
    default: 'Utsavya Celebrations | Event Management in Lucknow',
    template: '%s | Utsavya Celebrations',
  },
  description:
    'Event management in Lucknow. Bespoke Indian weddings, haldi, mehendi, sangeet, mandap decor, and private celebrations by Utsavya Celebrations.',
  keywords: [
    'event management in Lucknow',
    'wedding planner in Lucknow',
    'Utsavya Celebrations',
    'haldi mehendi decor Lucknow',
    'private celebrations Lucknow',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-[#FDF8EC] text-[#241A24]">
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
