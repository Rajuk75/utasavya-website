import localFont from 'next/font/local';
import 'lenis/dist/lenis.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/motion/SmoothScroll';
import './globals.css';
import '@/styles/navigation.css';
import '@/styles/hero.css';
import '@/styles/sections.css';
import '@/styles/gallery.css';
import '@/styles/enquiry.css';
import '@/styles/responsive.css';
import '@/styles/site.css';
import '@/styles/footer.css';

const display = localFont({
  src: [
    { path: './fonts/playfair-latin.woff2', weight: '400 900', style: 'normal' },
    { path: './fonts/playfair-italic-latin.woff2', weight: '400 900', style: 'italic' },
  ],
  variable: '--font-serif',
  display: 'swap',
});
const body = localFont({ src: './fonts/manrope-latin.woff2', weight: '200 800', variable: '--font-body', display: 'swap' });

export const metadata = {
  title: { default: 'Utsavya | Indian Weddings & Celebrations', template: '%s | Utsavya' },
  description: 'Wedding, mehendi, haldi and birthday decor, entertainment and thoughtful family celebrations in Delhi, Udaipur and Goa.',
};

export default function RootLayout({ children }) {
  return <html lang="en" className={display.variable + ' ' + body.variable}><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header /><SmoothScroll><main id="main-content">{children}</main></SmoothScroll><Footer />
  </body></html>;
}

