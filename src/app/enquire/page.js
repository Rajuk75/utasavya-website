import Reserve from '@/features/enquiry/Reserve';

export const metadata = {
  title: 'Plan your event',
  description:
    'Enquire with Utsavya Celebrations for weddings, pre-wedding events, and private celebrations in Lucknow.',
};

export default function EnquirePage({ searchParams }) {
  const initialPackage =
    typeof searchParams?.package === 'string' ? searchParams.package : '';
  const initialOccasion =
    typeof searchParams?.occasion === 'string' ? searchParams.occasion : '';

  return (
    <Reserve
      key={`${initialPackage}-${initialOccasion}`}
      initialPackage={initialPackage}
      initialOccasion={initialOccasion}
    />
  );
}
