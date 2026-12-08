'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Spread() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('#spreadContent', {
        yPercent: -25,
        ease: 'none',
        scrollTrigger: {
          trigger: '#spread',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="spread"
      className="w-full bg-white text-[#0d0e13] py-20 sm:py-32 px-6"
    >
      <div
        id="spreadContent"
        className="max-w-screen-2xl flex flex-col items-center mx-auto will-change-transform"
      >
        <div className="flex items-center gap-3">
          <svg
            className="size-4"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z"
              fill="currentColor"
            />
          </svg>
          <h2 className="text-sm tracking-wide">In the market</h2>
        </div>

        <div className="text-center mt-7">
          <h2 className="font-display text-6xl sm:text-[9rem] tracking-tighter leading-[0.95]">
            Scale
          </h2>
          <h2 className="font-display text-6xl sm:text-[9rem] tracking-tighter leading-[0.95]">
            the Brand
          </h2>
          <p className="text-base sm:text-2xl sm:mt-10 mt-6 leading-relaxed max-w-xl mx-auto text-black/65">
            Find out how Meta Ads, Google Search, and creative testing come together to drive measurable growth.
          </p>
          <a
            className="border-b border-zinc-400 mt-6 sm:mt-10 inline-block text-sm sm:text-base hover:border-black transition-colors"
            href="#profile"
          >
            Read Sagar&apos;s story
          </a>
        </div>
      </div>
    </section>
  );
}
