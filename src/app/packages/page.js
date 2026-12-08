import PackagePlanner from '@/features/packages/PackagePlanner';
import { occasions } from '@/content/catalogue';

export const metadata = { title: 'Decor packages & add-ons' };
export default function PackagesPage({ searchParams }) {
  const occasion = occasions.includes(searchParams.occasion) ? searchParams.occasion : '';
  return <PackagePlanner occasion={occasion} />;
}
