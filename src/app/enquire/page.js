import { addOns, occasions, packages } from '@/content/catalogue';
import Reserve from '@/features/enquiry/Reserve';

export const metadata = { title: 'Plan your event' };

export default function EnquirePage({ searchParams }) {
  const extras = [searchParams.addon ?? []].flat();
  const initialPackage = packages.find(item => item.id === searchParams.package)?.id || '';
  const initialOccasion = occasions.includes(searchParams.occasion) ? searchParams.occasion : '';
  const initialExtras = addOns.filter(item => extras.includes(item.id)).map(item => item.id);
  return <Reserve key={JSON.stringify([initialPackage, initialOccasion, initialExtras])}
    initialPackage={initialPackage} initialOccasion={initialOccasion} initialExtras={initialExtras} />;
}
