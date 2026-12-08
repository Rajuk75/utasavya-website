'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Playreel() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.play-reel',
          pin: true,
          start: 'top top',
          end: '+=140%',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      tl.to('.reel-frame', {
        height: '100vh',
        width: '100vw',
        ease: 'none',
      }).to(
        '.reel-words',
        {
          gap: '1.5rem',
          ease: 'none',
        },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      <section
        id="performance"
        className="play-reel overflow-hidden relative w-full h-screen bg-[#0d0e13]"
      >
        <div className="reel-frame w-52 sm:w-80 h-32 sm:h-48 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/workimg2.webp"
            alt="Campaigns in motion"
            className="h-full w-full object-cover brightness-75"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        <div className="relative z-10 flex flex-col justify-between w-full h-full text-[#e4e0db] py-16 sm:py-20 px-6">
          <div className="flex items-center justify-center gap-2">
            <svg
              className="size-3"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.41908 4.56679L6.13722 0L4.85418 4.92566L0 6L4.85418 7.25435L6.13722 12L7.3276 7.25435L12 6L7.41908 4.56679Z"
                fill="currentColor"
              />
            </svg>
            <h2 className="text-sm tracking-wide">Campaigns in motion</h2>
          </div>

          <h2 className="reel-words w-full flex items-center justify-center gap-16 sm:gap-[32%] font-display font-medium">
            <span className="text-5xl sm:text-8xl lg:text-9xl">Growth</span>
            <span className="text-5xl sm:text-8xl lg:text-9xl">Reel</span>
          </h2>

          <p className="text-center text-xs sm:text-sm text-[#e4e0db]/80 max-w-md mx-auto leading-relaxed">
            3+ years • 85+ campaigns • 4.4x average ROAS — performance marketing built to scale.
          </p>
        </div>
      </section>
    </div>
  );
}
