'use client';

import { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, motionAllowed, ScrollTrigger } from '@/lib/motion';

const ScrollContext = createContext(null);
export const useScrollController = () => useContext(ScrollContext);

export default function SmoothScroll({ children }) {
  const controller = useRef(null);
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(motionAllowed, () => {
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
      controller.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      const tick = time => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        controller.current = null;
      };
    });
    let active = true;
    document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
    return () => { active = false; media.revert(); };
  }, []);
  return <ScrollContext.Provider value={controller}>{children}</ScrollContext.Provider>;
}
