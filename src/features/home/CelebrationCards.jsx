import Image from 'next/image';
import Link from 'next/link';
import { photos, photoUrl } from '@/content/photos';
import { Arrow } from '@/components/layout/Brand';
import { Mask } from '@/components/motion/Reveals';

const cards = [
  { title: 'Wedding celebrations', href: '/weddings', photo: photos.mandap, detail: 'From haldi and mehendi to the pheras and reception.' },
  { title: 'Birthday parties', href: '/birthdays', photo: photos.birthday, detail: 'From a first candle to a milestone shared with family.' },
];
export default function CelebrationCards() {
  return (
    <section id="experiences" className="section-wrap occasion-cards">
      <p className="section-label">Our celebrations</p><h2 className="section-title">Gather your <em>favourite people.</em></h2>
      <div className="occasion-grid">{cards.map(card => (
        <Link className="occasion-card" key={card.href} href={card.href}>
          <Mask className="occasion-photo"><Image src={photoUrl(card.photo)} alt={card.photo.alt} fill sizes="(max-width: 700px) 100vw, 45vw" /></Mask>
          <div className="occasion-caption"><div><h3>{card.title}</h3><p>{card.detail}</p></div><span><Arrow /></span></div>
        </Link>
      ))}</div>
    </section>
  );
}
