'use client';

import { useRef } from 'react';
import { gsap, motionAllowed, useClientLayoutEffect } from '@/lib/motion';

function useReveal(animate, immediate = false) {
  const ref = useRef(null);
  useClientLayoutEffect(() => {
    const media = gsap.matchMedia();
    const el = ref.current;
    media.add(motionAllowed, () => {
      const trigger = immediate ? undefined : { trigger: el, start: 'top 94%', once: true };
      animate(el, trigger);
    });
    return () => media.revert();
  }, [animate, immediate]);
  return ref;
}

function revealMask(el, scrollTrigger) {
  gsap.from(el, { clipPath: 'inset(8% 0% 14% 0%)', duration: 1.15, ease: 'power3.out', scrollTrigger });
}
function revealText(el, scrollTrigger) {
  gsap.from(el.querySelectorAll('[data-line]'), { yPercent: 103, duration: 0.95, stagger: 0.1, ease: 'power3.out', scrollTrigger });
}
function revealGroup(el, scrollTrigger) {
  gsap.from(el.children, { y: 18, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power2.out', scrollTrigger });
}

export function Mask({ children, className = '' }) {
  return <div ref={useReveal(revealMask)} className={'mask ' + className}>{children}</div>;
}
export function TextReveal({ as: Tag = 'h2', lines, className = '', immediate = false, label }) {
  return (
    <Tag ref={useReveal(revealText, immediate)} className={className} aria-label={label}>
      {lines.map((line, i) => <span className="line-mask" key={i}><span data-line>{line}</span></span>)}
    </Tag>
  );
}
export function Stagger({ children, className = '' }) {
  return <div ref={useReveal(revealGroup)} className={className}>{children}</div>;
}

