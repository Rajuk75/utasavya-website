import EditorialIntro from '@/components/layout/EditorialIntro';
import DetailList from '@/components/layout/DetailList';
import EnquiryBanner from '@/components/layout/EnquiryBanner';
import { photos } from '@/content/photos';

export const metadata = { title: 'Birthday celebrations' };
const details = [
  ['First birthdays', 'A shaded family seating area, a colourful cake table and space for grandparents to gather for the first candle.'],
  ['Children’s parties', 'Choose a favourite colour, character or game as the starting point. We plan the backdrop, activities with a host and return gifts around it.'],
  ['Milestone birthdays', 'Bring the generations together with a floral backdrop, music they know and a place to share photographs and stories.'],
  ['The finishing touches', 'Coordinate cake-table styling with your baker, set out personalised return gifts and ask about reel shooting to capture the candle moment.'],
];
export default function BirthdaysPage() {
  return <><EditorialIntro label="Birthdays" title="Candles, colour" accent="and cake." photo={photos.birthday}
    action="Plan a birthday" href="/enquire?occasion=Birthday">A party on the terrace or an evening with the whole khandaan. We dress the space, plan the entertainment and make the guest of honour feel celebrated.</EditorialIntro>
    <DetailList label="Birthday planning" title="A party for every age." items={details} />
    <EnquiryBanner title="Choose a birthday decor package." href="/packages?occasion=Birthday" action="Explore packages" /></>;
}
