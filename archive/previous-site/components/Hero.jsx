'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Masked text reveal (Exoape style)
      gsap.fromTo(
        '.para p span',
        { y: '100%', rotate: 6, opacity: 0 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.4,
          stagger: 0.1,
          delay: 0.15,
          ease: 'power4.out',
        }
      );

      gsap.fromTo(
        '.headings h1 span',
        { y: '100%', rotate: 8, opacity: 0 },
        {
          y: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.7,
          stagger: 0.14,
          delay: 0.35,
          ease: 'power4.out',
        }
      );

      // Exoape-style long 3D scroll parallax (matching sagar-portfolio)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        '.picture img',
        {
          opacity: 0.65,
          yPercent: 15,
          ease: 'none',
        },
        0
      );

      tl.to(
        '.heroTextContainer',
        {
          yPercent: -35,
          ease: 'none',
        },
        0
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full h-[200vh] overflow-hidden bg-black text-white"
    >
      {/* Full-bleed Tall Portrait Wedding Image (sagar-portfolio / Exoape style) */}
      <div className="picture relative w-full h-full overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/hero-wedding-mirror-portrait.jpg"
          alt="Utsavaya Luxury Wedding & Event Planner"
          className="w-full h-[270vh] object-cover object-center will-change-transform"
        />
        {/* Soft gradient scrim for crisp text contrast over bright open sky */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/60" />
      </div>

      {/* Text Layer */}
      <div className="absolute w-full top-0 left-0">
        <div className="heroTextContainer text-white mx-auto h-full px-6 sm:px-24 lg:px-32 will-change-transform">
          <div className="para mt-[14rem] sm:mt-[24rem] space-y-1">
            {[
              'Bespoke Indian weddings & luxury celebrations',
              'crafted with timeless floral artistry, mirror aisles,',
              'warm hospitality, and unforgettable moments across India.',
            ].map((item) => (
              <p
                key={item}
                className="font-light overflow-hidden text-lg sm:text-2xl leading-relaxed text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
              >
                <span className="block origin-left">{item}</span>
              </p>
            ))}
          </div>

          <div className="headings mt-10 sm:mt-24">
            {['Utsavaya', 'Events'].map((item) => (
              <h1
                key={item}
                className="font-display text-6xl sm:text-[10rem] lg:text-[13.5rem] font-bold tracking-tighter leading-[0.95] overflow-hidden drop-shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
              >
                <span className="block origin-left">{item}</span>
              </h1>
            ))}
          </div>

          <div className="mt-16 sm:mt-28">
            <p className="font-light text-base sm:text-2xl sm:w-[42%] leading-relaxed text-white/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
              Full-service wedding &amp; event planning studio designing royal
              destination weddings, sangeet nights, and intimate celebrations with
              effortless precision.
            </p>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8 mt-8 sm:mt-20">
              <a
                className="border-b pb-1 text-base sm:text-lg border-white inline-block text-white hover:opacity-80 transition-opacity"
                href="#work"
              >
                Wedding &amp; Event Planners
              </a>

              <div className="flex gap-14 sm:gap-28 text-sm drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                <div className="space-y-2.5">
                  {[
                    'Destination Weddings',
                    'Floral & Decor Design',
                    'Sangeet & Production',
                    'Guest Hospitality',
                  ].map((item) => (
                    <span key={item} className="block opacity-95">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="space-y-2.5">
                  {[
                    'Utsavaya Events',
                    'Luxury Celebrations',
                    'New Delhi • Udaipur • Goa',
                  ].map((item) => (
                    <span key={item} className="block opacity-95">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
