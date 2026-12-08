import Image from 'next/image';
import Link from 'next/link';
import { photoUrl } from '@/content/photos';
import { Arrow } from './Brand';

export default function EditorialIntro({ label, title, accent, children, photo, action, href }) {
  return (
    <section className="editorial-intro">
      <div className="intro-inner section-wrap">
        <div className="intro-words">
          <p className="section-label">{label}</p><h1 className="section-title">{title} <em>{accent}</em></h1>
          <p className="intro-body">{children}</p>
          {action && <Link className="button button-wine" href={href}>{action} <Arrow /></Link>}
        </div>
        <div className="intro-photo"><Image src={photoUrl(photo)} alt={photo.alt} fill priority sizes="(max-width: 800px) 100vw, 49vw" /></div>
      </div>
    </section>
  );
}
