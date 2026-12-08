import Gallery from '@/features/gallery/Gallery';
import EnquiryBanner from '@/components/layout/EnquiryBanner';

export const metadata = { title: 'Celebration gallery' };
export default function GalleryPage() {
  return <><Gallery /><EnquiryBanner title="Have a setting in mind?" /></>;
}
