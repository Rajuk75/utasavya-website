import EditorialIntro from '@/components/layout/EditorialIntro';
import DetailList from '@/components/layout/DetailList';
import Experiences from '@/features/weddings/Experiences';
import EnquiryBanner from '@/components/layout/EnquiryBanner';
import { photos } from '@/content/photos';

export const metadata = { title: 'Weddings, haldi & mehendi' };
const rituals = [
  ['Haldi & mehendi', 'Embroidered chhatris, brass urlis filled with petals and a comfortable gadda for the bride. We arrange mehendi, pooja essentials and space for the family to gather.'],
  ['Sangeet & wedding day', 'We plan the stage cues, floral entrance and mandap around your ceremony. Add an aarti welcome or a petal shower for the walk in.'],
  ['Post-wedding reception', 'A floral stage, guest seating and a selfie corner carry the evening from family portraits to the final song.'],
];
export default function WeddingsPage() {
  return <><EditorialIntro label="Weddings" title="From haldi" accent="to pheras." photo={photos.arrival}
    action="Plan your wedding" href="/enquire?occasion=Wedding">Sunlit mehendi afternoons, a sangeet with your cousins and a mandap ready for your vows. We design each gathering around your family’s way of celebrating.</EditorialIntro>
    <DetailList label="Wedding rituals" title="Across the wedding days." items={rituals} />
    <Experiences /><EnquiryBanner title="Find your wedding decor package." href="/packages?occasion=Wedding" action="Explore packages" /></>;
}
