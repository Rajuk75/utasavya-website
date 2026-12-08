'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import PillButton from '@/features/fetevora/PillButton';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/weddings', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/enquire', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#162219] text-white border-b border-white/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark with lime-green period */}
        <Link
          href="/"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white flex items-baseline"
        >
          <span>Utsavaya</span>
          <span className="inline-block w-1.5 h-1.5 bg-[#B8D982] ml-0.5" />
        </Link>

        {/* Center: Desktop Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  active
                    ? 'text-[#B8D982]'
                    : 'text-white/80 hover:text-[#B8D982]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Plan With Us Lime Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <PillButton href="/enquire" variant="lime">
              Plan With Us
            </PillButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full bg-white/10 border border-white/15 gap-1.5"
          >
            <span
              className={`block w-4 h-0.5 bg-white transition-transform duration-200 ${
                open ? 'rotate-45 translate-y-1' : ''
              }`}
            />
            <span
              className={`block w-4 h-0.5 bg-white transition-transform duration-200 ${
                open ? '-rotate-45 -translate-y-1' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#162219] border-t border-white/10 px-5 py-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block py-2.5 text-sm font-medium border-b border-white/10 ${
                pathname === item.href ? 'text-[#B8D982]' : 'text-white/85'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2">
            <PillButton href="/enquire" variant="lime" className="w-full">
              Plan With Us
            </PillButton>
          </div>
        </div>
      )}
    </header>
  );
}
