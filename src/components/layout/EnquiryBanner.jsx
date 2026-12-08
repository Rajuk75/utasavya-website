import Link from 'next/link';
import { Arrow, Flower } from './Brand';

export default function EnquiryBanner({ href = '/enquire', title = 'What are you celebrating?', action = 'Plan your event' }) {
  return (
    <section className="enquiry-banner" id="reserve">
      <div className="section-wrap"><Flower className="banner-flower" />
        <h2>{title}</h2><Link href={href} className="button button-wine">{action} <Arrow /></Link>
      </div>
    </section>
  );
}
