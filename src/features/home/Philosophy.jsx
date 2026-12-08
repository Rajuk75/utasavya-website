import Image from 'next/image';
import Link from 'next/link';
import { photos, photoUrl } from '@/content/photos';
import { Mask, Stagger, TextReveal } from '@/components/motion/Reveals';
import { Arrow } from '@/components/layout/Brand';

export default function Philosophy() {
  const photo = photos.chhatri;
  return (
    <section className="section-wrap philosophy" id="philosophy" aria-labelledby="philosophy-heading">
      <Mask className="philosophy-photo"><Image src={photoUrl(photo)} alt={photo.alt} fill sizes="(min-width: 800px) 45vw, 100vw" /></Mask>
      <div className="philosophy-copy">
        <p className="section-label">About Utsavya</p>
        <div id="philosophy-heading"><TextReveal className="section-title" lines={['It begins', <em key="you">with you.</em>]} /></div>
        <Stagger className="editorial-copy">
          <p>For five years, we’ve helped families make room for the things they remember. The smell of fresh genda, a favourite song at the sangeet, the little hands reaching for a birthday gift.</p>
          <p>Tell us who is coming and what you love. We’ll work those details into the decor, the welcome and the flow of your day.</p>
          <Link className="text-link" href="/about">Our story <Arrow /></Link>
        </Stagger>
      </div>
    </section>
  );
}

