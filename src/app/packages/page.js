import Link from 'next/link';
import { packagesData } from '@/constants/utsavya';
import ClosingCtaBand from '@/features/home/ClosingCtaBand';

export const metadata = {
  title: 'Packages',
  description:
    'Compare Classic, Gold, and Diamond wedding & celebration packages by Utsavya Celebrations in Lucknow.',
};

export default function PackagesPage() {
  const themeClasses = {
    classic: 'bg-[#F4EBDA] text-[#241A24] border-[#E4D9C5]',
    gold: 'bg-[#EED185] text-[#241A24] border-[#DFBE68]',
    diamond: 'bg-[#541A55] text-white border-[#541A55]',
  };

  return (
    <>
      <section className="py-14 sm:py-20 px-5 sm:px-8 max-w-[1380px] mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
            Packages
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#541A55] mb-4">
            Choose what fits <span>your story</span>
          </h1>
          <p className="text-sm sm:text-base text-[#665B63] leading-relaxed">
            Every tier can be tailored to your venue, rituals, and guest count in Lucknow. Select any package below to pre-fill your enquiry.
          </p>
        </div>

        {/* Classic (Cream), Gold (Gold), Diamond (Plum) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packagesData.map((pkg) => {
            const isDiamond = pkg.theme === 'diamond';
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl border p-7 sm:p-9 flex flex-col justify-between gap-8 ${
                  themeClasses[pkg.theme]
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-display text-2xl font-bold">
                      {pkg.name}
                    </span>
                    <Link
                      href={`/enquire?package=${pkg.id}`}
                      aria-label={`Select ${pkg.name} package`}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-transform hover:scale-110 ${
                        isDiamond
                          ? 'border-[#EED185] text-[#EED185]'
                          : 'border-[#541A55] text-[#541A55]'
                      }`}
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-current" />
                    </Link>
                  </div>

                  <div
                    className={`font-display text-4xl font-bold mb-2 ${
                      isDiamond ? 'text-[#EED185]' : 'text-[#541A55]'
                    }`}
                  >
                    {pkg.price}
                  </div>
                  <p className={`text-xs mb-6 ${isDiamond ? 'text-white/80' : 'text-[#665B63]'}`}>
                    {pkg.subtitle}
                  </p>

                  <div
                    className={`h-[1px] w-full mb-6 ${
                      isDiamond ? 'bg-white/15' : 'bg-[#241A24]/15'
                    }`}
                  />

                  <ul className="space-y-3 text-sm">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`font-bold ${
                            isDiamond ? 'text-[#EED185]' : 'text-[#541A55]'
                          }`}
                        >
                          ✓
                        </span>
                        <span className={isDiamond ? 'text-white/95' : 'text-[#241A24]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/enquire?package=${pkg.id}`}
                  className={`inline-flex items-center justify-center rounded-full py-3 px-6 text-xs font-semibold transition-colors ${
                    isDiamond
                      ? 'bg-[#EED185] text-[#541A55] hover:bg-[#FDF8EC]'
                      : 'bg-[#541A55] text-white hover:bg-[#16271D]'
                  }`}
                >
                  Choose
                </Link>
              </div>
            );
          })}
        </div>
      </section>
      <ClosingCtaBand />
    </>
  );
}
