'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ASSETS } from '@/constants/assets';
import { celebrationFolders, siteConfig } from '@/constants/utsavya';

export default function Footer() {
  const router = useRouter();
  const [occasion, setOccasion] = useState(celebrationFolders[0].slug);

  const handlePlan = (e) => {
    e.preventDefault();
    router.push(`/enquire?occasion=${encodeURIComponent(occasion)}`);
  };

  return (
    <footer className="bg-[#16271D] text-white rounded-t-[28px] mt-12 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 pt-14 sm:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Col 1: Short Company Line */}
          <div className="lg:col-span-3 space-y-4">
            <Link href="/" className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ASSETS.logo.white}
                alt="Utsavya Celebrations"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-xs sm:text-sm text-[#B8C7BD] leading-relaxed">
              {siteConfig.tagline}
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#EED185]">
              Serving {siteConfig.city}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/90 hover:bg-white/10 transition-colors"
              >
                Instagram
              </a>
              <a
                href={siteConfig.socials.justdial}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/90 hover:bg-white/10 transition-colors"
              >
                Justdial
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#EED185] block">
              Quick Links
            </span>
            <ul className="space-y-2 text-sm text-[#B8C7BD]">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/catalogue" className="hover:text-white transition-colors">Catalogue</Link></li>
              <li><Link href="/packages" className="hover:text-white transition-colors">Packages</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About us</Link></li>
              <li><Link href="/enquire" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 3: Lucknow Contact Block */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#EED185] block">
              Contact ({siteConfig.city})
            </span>
            <ul className="space-y-2 text-sm text-[#B8C7BD]">
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              {siteConfig.phones.map((p) => (
                <li key={p.raw}>
                  <a
                    href={`https://wa.me/${p.raw}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {p.display} (WhatsApp)
                  </a>
                </li>
              ))}
              <li>Hussainganj, Lucknow, Uttar Pradesh</li>
              <li className="text-[#B8D982] font-medium">{siteConfig.hours}</li>
            </ul>
          </div>

          {/* Col 4: Choose your occasion + Plan Selector */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#EED185] block">
              Quick Enquiry
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
              Choose your occasion{' '}
              <span className="text-[#B8D982]">&amp; plan</span>
            </h3>
            <form
              onSubmit={handlePlan}
              className="flex items-center gap-2 rounded-full bg-white/10 border border-white/15 pl-4 pr-1.5 py-1.5 mt-2"
            >
              <select
                aria-label="Choose your occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="bg-transparent text-xs sm:text-sm text-white focus:outline-none flex-1 min-w-0 cursor-pointer [&>option]:text-[#16271D]"
              >
                {celebrationFolders.map((f) => (
                  <option key={f.id} value={f.slug}>
                    {f.title}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="rounded-full bg-[#541A55] hover:bg-[#6a226b] text-white px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
              >
                Plan
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs text-[#B8C7BD]/80">
          <p>© {new Date().getFullYear()} Utsavya Celebrations. All rights reserved.</p>
          <p>Event Management · Lucknow</p>
        </div>

        {/* Giant Soft Lime-Green Gradient Wordmark */}
        <div className="pt-4 sm:pt-6 pb-4 sm:pb-8 select-none pointer-events-none overflow-hidden text-center">
          <div className="font-display font-black tracking-tighter leading-[1.05] text-[20vw] sm:text-[15.5vw] bg-gradient-to-b from-[#B8D982] via-[#B8D982]/55 to-[#16271D] bg-clip-text text-transparent">
            Utsavya
          </div>
        </div>
      </div>
    </footer>
  );
}
