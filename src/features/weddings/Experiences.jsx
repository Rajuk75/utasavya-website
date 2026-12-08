'use client';

import Image from 'next/image';
import { useState } from 'react';
import { experiences } from '@/content/weddings';
import { photoUrl } from '@/content/photos';
import { Mask, Stagger, TextReveal } from '@/components/motion/Reveals';

export default function Experiences() {
  const [open, setOpen] = useState(0);
  const [preview, setPreview] = useState(0);
  const photo = experiences[preview].photo;
  return (
    <section className="experiences" id="experiences" aria-label="Signature experiences">
      <div className="section-wrap experience-layout">
        <div>
          <p className="section-label">What we do</p>
          <TextReveal className="section-title" lines={['Signature', <em key="exp">experiences.</em>]} />
          <Stagger className="experience-list">
            {experiences.map((item, i) => (
              <div className="experience-item" key={item.name}>
                <h3><button type="button" aria-expanded={open === i} aria-controls={'experience-' + i}
                  onClick={() => { setOpen(open === i ? null : i); setPreview(i); }}>
                  {item.name}<span aria-hidden="true">{open === i ? '−' : '+'}</span>
                </button></h3>
                <p id={'experience-' + i} hidden={open !== i}>{item.detail}</p>
              </div>
            ))}
          </Stagger>
        </div>
        <Mask className="experience-photo"><Image src={photoUrl(photo)} alt={photo.alt} fill sizes="(min-width: 800px) 43vw, 100vw" /></Mask>
      </div>
    </section>
  );
}

