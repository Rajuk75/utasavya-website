import CatalogueClient from '@/features/catalogue/CatalogueClient';

export const metadata = {
  title: 'Catalogue',
  description:
    'Explore Utsavya Celebrations folders in Lucknow: Pre-wedding events, Post-wedding events, Private celebrations, and Charity events.',
};

export default function CataloguePage({ searchParams }) {
  const initialFolder =
    typeof searchParams?.folder === 'string' ? searchParams.folder : '';
  return <CatalogueClient initialFolder={initialFolder} />;
}
