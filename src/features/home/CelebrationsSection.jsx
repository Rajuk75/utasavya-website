'use client';

import Link from 'next/link';
import { celebrationFolders } from '@/constants/utsavya';

const cardThemes = [
  {
    bg: 'bg-[#F4EBDA] text-[#241A24] border-[#E4D9C5]',
    muted: 'text-[#665B63]',
    title: 'text-[#541A55]',
    pill: 'bg-white/85 text-[#541A55]',
    cta: 'bg-[#541A55] text-white hover:bg-[#16271D]',
  },
  {
    bg: 'bg-[#EED185] text-[#241A24] border-[#DFBE68]',
    muted: 'text-[#241A24]/80',
    title: 'text-[#541A55]',
    pill: 'bg-[#FDF8EC]/90 text-[#541A55]',
    cta: 'bg-[#541A55] text-white hover:bg-[#16271D]',
  },
  {
    bg: 'bg-[#FDF8EC] text-[#241A24] border-[#E4D9C5]',
    muted: 'text-[#665B63]',
    title: 'text-[#541A55]',
    pill: 'bg-[#F4EBDA] text-[#541A55]',
    cta: 'bg-[#541A55] text-white hover:bg-[#16271D]',
  },
  {
    bg: 'bg-[#541A55] text-white border-[#541A55]',
    muted: 'text-white/80',
    title: 'text-[#EED185]',
    pill: 'bg-white/10 text-[#EED185]',
    cta: 'bg-[#EED185] text-[#541A55] hover:bg-[#FDF8EC]',
  },
];

export default function CelebrationsSection() {
  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1380px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
            Our Celebrations
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#541A55]">
            Crafted for every{' '}
            <span>gathering</span>
          </h2>
        </div>
        <Link
          href="/catalogue"
          className="text-xs sm:text-sm font-semibold text-[#541A55] hover:text-[#16271D] underline underline-offset-4 transition-colors"
        >
          Catalogue
        </Link>
      </div>

      {/* Sticky Stacking Half-Image / Half-Text Celebration Cards */}
      <div className="flex flex-col gap-8 sm:gap-10 pb-8">
        {celebrationFolders.map((folder, idx) => {
          const theme = cardThemes[idx % cardThemes.length];
          return (
            <article
              key={folder.id}
              style={{
                top: `calc(92px + ${idx * 18}px)`,
                zIndex: idx + 1,
              }}
              className={`sticky rounded-2xl border overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[300px] sm:min-h-[340px] ${theme.bg}`}
            >
              {/* Half Image with outer card frame padding */}
              <div className="p-4 sm:p-6">
                <div className="relative h-[220px] md:h-full rounded-xl overflow-hidden bg-[#F4EBDA]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={folder.cover}
                    alt={folder.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Half Text */}
              <div className="p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest ${theme.pill}`}>
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className={`font-display text-2xl sm:text-4xl font-bold tracking-tight mb-3 ${theme.title}`}>
                    {folder.title}
                  </h3>

                  <p className={`text-sm sm:text-base leading-relaxed max-w-md ${theme.muted}`}>
                    {folder.shortDesc}
                  </p>
                </div>

                <div>
                  <Link
                    href={`/catalogue?folder=${folder.id}`}
                    className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${theme.cta}`}
                  >
                    Open
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
