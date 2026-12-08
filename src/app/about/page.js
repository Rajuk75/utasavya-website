import EditorialIntro from '@/components/layout/EditorialIntro';
import DetailList from '@/components/layout/DetailList';
import EnquiryBanner from '@/components/layout/EnquiryBanner';
import { photos } from '@/content/photos';

export const metadata = { title: 'About us' };
const details = [
  ['Decor with a personal touch', 'We design the setting around your home, venue and rituals. That might mean a genda-draped haldi corner, an intimate mandap or a colourful birthday backdrop.'],
  ['Entertainment for the whole family', 'We bring hosts, DJs and choreographers into the plan, with room for a cousin’s solo, a family performance or a round of birthday games.'],
  ['Rituals, gifts and keepsakes', 'Mehendi designs, pooja essentials and personalised return gifts are part of the conversation from the start.'],
  ['How we work with caterers', 'Your chosen caterer handles the cooking. We coordinate the decor, seating and event timings around their service.'],
];
export default function AboutPage() {
  return <><EditorialIntro label="About Utsavya" title="Five years of" accent="family celebrations." photo={photos.chhatri}>
    Welcome to Utsavya. For five years we’ve helped families celebrate the days around a wedding, the birthdays in between and the small rituals that tie them together. We take care of the planning so you can spend that time with the people you love.
  </EditorialIntro><DetailList label="Our approach" title="The details we look after." items={details} />
  <EnquiryBanner title="Tell us what matters to your family." /></>;
}
