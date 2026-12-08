'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ASSETS } from '@/constants/assets';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/catalogue', label: 'Catalogue' },
  { href: '/packages', label: 'Packages' },
  { href: '/about', label: 'About us' },
  { href: '/enquire', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FDF8EC]/95 backdrop-blur-md border-b border-[#E4D9C5]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-[74px] flex items-center justify-between gap-4">
        {/* Left: Transparent Utsavya Logo */}
        <Link href="/" className="flex items-center shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.logo.plum}
            alt="Utsavya Celebrations"
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </Link>

        {/* Center: Navigation Links with thin active underline */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#241A24]"
        >
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 transition-colors hover:text-[#541A55] ${
                  active ? 'text-[#541A55] font-semibold' : ''
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#541A55] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Plum "Plan your event" CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/enquire"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#541A55] hover:bg-[#EED185] text-white hover:text-[#541A55] px-4 py-2 text-xs font-semibold transition-colors shadow-sm"
          >
            Plan Event
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-full border border-[#E4D9C5] bg-[#F4EBDA] text-[#541A55] gap-1.5"
          >
            <span
              className={`block w-4 h-0.5 bg-[#541A55] transition-transform duration-200 ${
                open ? 'rotate-45 translate-y-1' : ''
              }`}
            />
            <span
              className={`block w-4 h-0.5 bg-[#541A55] transition-transform duration-200 ${
                open ? '-rotate-45 -translate-y-1' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#FDF8EC] border-t border-[#E4D9C5] px-5 py-4 space-y-2">
          {navItems.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block py-2.5 text-sm border-b border-[#E4D9C5]/60 ${
                  active ? 'text-[#541A55] font-bold underline underline-offset-4' : 'text-[#241A24]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/enquire"
              onClick={() => setOpen(false)}
              className="block w-full text-center rounded-full bg-[#541A55] hover:bg-[#EED185] text-white hover:text-[#541A55] py-2.5 text-xs font-semibold transition-colors"
            >
              Plan Event
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
