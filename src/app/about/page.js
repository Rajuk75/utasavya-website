import Link from 'next/link';
import {
  addOnItems,
  approachDetails,
  foundersData,
} from '@/constants/utsavya';
import AboutInteractiveSection from '@/features/about/AboutInteractiveSection';
import ClosingCtaBand from '@/features/home/ClosingCtaBand';

export const metadata = {
  title: 'About us',
  description:
    'Meet the Founder and Co-founder behind Utsavya Celebrations in Lucknow and explore our approach.',
};

export default function AboutPage() {
  return (
    <>
      {/* Interactive About Overview (Left 3 Cards + Right Stats & Photo) */}
      <AboutInteractiveSection />

      {/* Signature Add-Ons Sticky Cards */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 max-w-[1380px] mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
            Signature Add-Ons
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#541A55]">
            Every Occasion, Extraordinary
          </h2>
        </div>

        <div className="flex flex-col gap-8 sm:gap-10 pb-6">
          {addOnItems.map((addon, idx) => {
            const themes = [
              {
                bg: 'bg-[#F4EBDA] text-[#241A24] border-[#E4D9C5]',
                title: 'text-[#541A55]',
                muted: 'text-[#665B63]',
                pill: 'bg-white/85 text-[#541A55]',
                cta: 'bg-[#541A55] text-white hover:bg-[#16271D]',
              },
              {
                bg: 'bg-[#EED185] text-[#241A24] border-[#DFBE68]',
                title: 'text-[#541A55]',
                muted: 'text-[#241A24]/80',
                pill: 'bg-[#FDF8EC]/90 text-[#541A55]',
                cta: 'bg-[#541A55] text-white hover:bg-[#16271D]',
              },
              {
                bg: 'bg-[#FDF8EC] text-[#241A24] border-[#E4D9C5]',
                title: 'text-[#541A55]',
                muted: 'text-[#665B63]',
                pill: 'bg-[#F4EBDA] text-[#541A55]',
                cta: 'bg-[#541A55] text-white hover:bg-[#16271D]',
              },
              {
                bg: 'bg-[#541A55] text-white border-[#541A55]',
                title: 'text-[#EED185]',
                muted: 'text-white/85',
                pill: 'bg-white/10 text-[#EED185]',
                cta: 'bg-[#EED185] text-[#541A55] hover:bg-[#FDF8EC]',
              },
            ];
            const theme = themes[idx % themes.length];

            return (
              <article
                key={addon.title}
                style={{
                  top: `calc(92px + ${idx * 18}px)`,
                  zIndex: idx + 1,
                }}
                className={`sticky rounded-2xl border overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[280px] sm:min-h-[320px] ${theme.bg}`}
              >
                <div className="p-4 sm:p-6">
                  <div className="relative h-[210px] md:h-full rounded-xl overflow-hidden bg-[#F4EBDA]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={addon.photo}
                      alt={addon.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="p-6 sm:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest mb-4 ${theme.pill}`}>
                      Add-On 0{idx + 1}
                    </span>
                    <h3 className={`font-display text-2xl sm:text-4xl font-bold tracking-tight mb-3 ${theme.title}`}>
                      {addon.title}
                    </h3>
                    <p className={`text-sm sm:text-base leading-relaxed max-w-md ${theme.muted}`}>
                      {addon.desc}
                    </p>
                  </div>

                  <div>
                    <Link
                      href="/enquire"
                      className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${theme.cta}`}
                    >
                      Add to Event
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Founders Section (Separate Cards with Padded Photo Frame) */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 max-w-[1380px] mx-auto">
        <div className="mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
            The People Behind Utsavya
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#541A55]">
            Meet our Founders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {foundersData.map((person, idx) => (
            <div
              key={person.name}
              className={`rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start ${
                idx === 0 ? 'bg-[#F4EBDA]' : 'bg-[#EED185]/45'
              }`}
            >
              <div className="w-32 h-40 sm:w-40 sm:h-48 rounded-2xl overflow-hidden bg-white/70 p-1.5 shrink-0 flex items-center justify-center">
                {person.photo ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={person.photo}
                    alt={person.name}
                    loading="lazy"
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-[#541A55] text-[#EED185] flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      className="w-12 h-12"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      />
                    </svg>
                  </div>
                )}
              </div>

              <div className="space-y-2.5">
                <span className="inline-block rounded-full bg-[#541A55] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                  {person.role}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#541A55]">
                  {person.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#665B63]">
                  {person.experience}
                </p>
                <p className="text-sm text-[#241A24]/85 leading-relaxed">
                  {person.bio}
                </p>
                <a
                  href={person.socialHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-xs font-semibold text-[#541A55] hover:text-[#16271D] underline underline-offset-4 pt-1 transition-colors"
                >
                  {person.socialLabel}
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-12 sm:py-16 px-5 sm:px-8 max-w-[1380px] mx-auto border-t border-[#E4D9C5]">
        <div className="mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
            Our Approach
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#541A55]">
            The details we look after.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {approachDetails.map((item) => (
            <div
              key={item.title}
              className={`rounded-3xl p-5 sm:p-6 flex flex-col gap-5 ${item.cardBg}`}
            >
              <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-white/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.photo}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2 px-1 pb-1">
                <h3 className="font-display text-xl font-bold text-[#541A55]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#241A24]/80 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClosingCtaBand />
    </>
  );
}
