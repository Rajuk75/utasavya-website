'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { gsap, motionAllowed, useClientLayoutEffect } from '@/lib/motion';
import Link from 'next/link';
import { scenes } from '@/content/weddings';
import { photoUrl, sceneNumber } from '@/content/photos';
import { useScrollController } from '@/components/motion/SmoothScroll';
import { Arrow } from '@/components/layout/Brand';
import { TextReveal } from '@/components/motion/Reveals';

const wipes = [
  'inset(0% 0% 0% 0%)', 'inset(50% 50% 50% 50%)',
  'inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 100%)', 'inset(0% 50% 0% 50%)',
];

export default function CinematicHero() {
  const [index, setIndex] = useState(0);
  const stage = useRef(null);
  const timeline = useRef(null);
  const scroll = useScrollController();
  const scene = scenes[index];

  useClientLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(motionAllowed, () => {
      const el = stage.current;
      const scenes = Array.from(el.querySelectorAll('.scene-photo'));
      scenes.forEach((sceneEl, i) => gsap.set(sceneEl, { clipPath: wipes[i] }));
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el, pin: true,
          start: () => 'top ' + document.querySelector('.masthead').offsetHeight + 'px',
          end: () => '+=' + (window.innerHeight * 4), scrub: 0.4,
          invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1,
        },
        onUpdate() { setIndex(Math.min(scenes.length - 1, Math.floor(this.time() + 0.5))); },
      });
      scenes.slice(1).forEach((next, i) => {
        tl.to(next, { clipPath: wipes[0], duration: 0.62, ease: 'power2.inOut' }, i + 0.19);
        tl.fromTo(next.querySelector('img'), { scale: 1.045 }, { scale: 1, duration: 0.8, ease: 'power2.out' }, i + 0.19);
      });
      tl.to({}, { duration: 0.01 }, scenes.length - 1 - 0.01);
      timeline.current = tl;
      return () => { timeline.current = null; };
    });
    return () => media.revert();
  }, []);

  function selectScene(i) {
    const trigger = timeline.current?.scrollTrigger;
    if (!trigger) { setIndex(i); return; }
    const target = trigger.start + (trigger.end - trigger.start) * i / (scenes.length - 1);
    if (scroll.current) scroll.current.scrollTo(target, { immediate: true });
    else window.scrollTo(0, target);
  }

  return (
    <section id="home" aria-label="Utsavya Events wedding scenes" className="hero">
      <div ref={stage} className="hero-stage">
        {scenes.map(({ photo }, i) => (
          <div key={photo.file} className={'scene-photo' + (index === i ? ' is-current' : '')} aria-hidden={index !== i}>
            <Image src={photoUrl(photo)} alt={photo.alt} fill sizes="100vw" priority={i === 0}
              loading={i === 0 ? undefined : 'eager'} fetchPriority={i === 0 ? 'high' : 'low'} />
          </div>
        ))}
        <div className="scene-shade" />
        <div className="hero-copy">
          <p className="eyebrow hero-intro"><span /> Indian weddings &amp; celebrations</p>
          {index !== 0 && <h1 className="sr-only">Utsavya Events</h1>}
          <TextReveal key={scene.photo.file} as={index === 0 ? 'h1' : 'h2'} immediate label={scene.heading.join(' ')} className="hero-title"
            lines={[scene.heading[0], <em key="italic">{scene.heading[1]}</em>]} />
          <p className="hero-description">{scene.copy}</p>
          <div className="hero-actions">
            <a className="button hero-button" href="#experiences">Explore celebrations <Arrow direction="down" /></a>
            <Link className="hero-packages" href="/packages">View packages <Arrow /></Link>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="scene-hud">
            <p className="eyebrow hud-label"><span>{sceneNumber(index)}</span> · {scene.scene}</p>
            <div className="scene-controls" role="group" aria-label="Select wedding scene">
              {scenes.map(({ photo, scene: sceneName }, i) => (
                <button type="button" key={photo.file} aria-pressed={index === i}
                  aria-label={'Show ' + sceneNumber(i) + ' · ' + sceneName} onClick={() => selectScene(i)}><span /></button>
              ))}
            </div>
          </div>
          <a href="#experiences" className="scroll-link"><span>Scroll to explore</span><i><Arrow direction="down" /></i></a>
        </div>
      </div>
    </section>
  );
}

