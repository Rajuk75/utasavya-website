import HeroSlideshow from '@/features/home/HeroSlideshow';
import CountdownSection from '@/features/home/CountdownSection';
import CelebrationsSection from '@/features/home/CelebrationsSection';
import PlayreelSection from '@/features/home/PlayreelSection';
import PackagesPreview from '@/features/home/PackagesPreview';
import RealMomentsSection from '@/features/home/RealMomentsSection';
import ClosingCtaBand from '@/features/home/ClosingCtaBand';

export default function Home() {
  return (
    <>
      <HeroSlideshow />
      <CountdownSection />
      <CelebrationsSection />
      <PlayreelSection />
      <PackagesPreview />
      <RealMomentsSection />
      <ClosingCtaBand />
    </>
  );
}
