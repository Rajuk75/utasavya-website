'use client';

import { useState } from 'react';
import Link from 'next/link';
import PillButton from '@/features/fetevora/PillButton';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#162219] text-white rounded-t-[28px] mt-10 overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10 pt-14 sm:pt-20 pb-8">
        {/* 4-Column Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Col 1: Brand + Social Pills */}
          <div className="lg:col-span-3 space-y-4">
            <Link
              href="/"
              className="font-display text-2xl font-bold tracking-tight text-white inline-flex items-baseline"
            >
              <span>Utsavaya</span>
              <span className="inline-block w-1.5 h-1.5 bg-[#B8D982] ml-0.5" />
            </Link>
            <p className="text-xs sm:text-sm text-[#B8C2B7] leading-relaxed max-w-xs">
              Bespoke wedding planning, floral styling, and celebration management crafted with calm precision.
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/90 hover:bg-white/10 transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/90 hover:bg-white/10 transition-colors"
              >
                Pinterest
              </a>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#B8D982] block">
              Explore
            </span>
            <ul className="space-y-2 text-sm text-[#B8C2B7]">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/weddings" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="/enquire" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 3: Say Hello */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#B8D982] block">
              Say Hello
            </span>
            <ul className="space-y-2 text-sm text-[#B8C2B7]">
              <li>
                <a href="mailto:hello@utsavaya.com" className="hover:text-white transition-colors">
                  hello@utsavaya.com
                </a>
              </li>
              <li>+91 98100 00000</li>
              <li>New Delhi · Udaipur · Goa</li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
              A little inspiration,{' '}
              <span className="font-serif italic font-normal text-[#B8D982]">
                occasionally
              </span>
            </h3>
            <p className="text-xs text-[#B8C2B7] leading-relaxed">
              Seasonal decor notes, venue guides, and real wedding stories delivered gently.
            </p>

            {joined ? (
              <p className="text-xs font-semibold text-[#B8D982] pt-2">
                Thank you for joining Utsavaya notes.
              </p>
            ) : (
              <form
                onSubmit={handleJoin}
                className="flex items-center gap-2 rounded-full bg-white/5 border border-white/15 pl-4 pr-1.5 py-1.5 mt-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="bg-transparent text-xs sm:text-sm text-white placeholder:text-[#B8C2B7]/60 focus:outline-none flex-1 min-w-0"
                />
                <PillButton type="submit" variant="lime">
                  Join
                </PillButton>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-xs text-[#B8C2B7]/80">
          <p>© 2026 Utsavaya Events. All rights reserved.</p>
          <p>Wedding planning &amp; event design · India</p>
        </div>

        {/* Giant Gradient Footer Wordmark */}
        <div className="pt-8 sm:pt-12 select-none pointer-events-none overflow-hidden text-center">
          <div
            className="font-display font-black tracking-tighter leading-[0.82] text-[20vw] sm:text-[15.5vw] bg-gradient-to-b from-[#B8D982] via-[#B8D982]/45 to-[#162219] bg-clip-text text-transparent"
          >
            Utsavaya
          </div>
        </div>
      </div>
    </footer>
  );
}
