'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { photos, photoUrl, sceneNumber } from '@/content/photos';
import { Arrow } from '@/components/layout/Brand';
import { Mask, TextReveal } from '@/components/motion/Reveals';
import { useScrollController } from '@/components/motion/SmoothScroll';

const album = Object.values(photos);
const categories = ['All', ...new Set(album.map(photo => photo.category))];

export default function Gallery() {
  const dialog = useRef(null);
  const scroll = useScrollController();
  const [category, setCategory] = useState('All');
  const [index, setIndex] = useState(0);
  const galleryPhotos = category === 'All' ? album : album.filter(photo => photo.category === category);
  useEffect(() => () => { scroll.current?.start(); }, [scroll]);
  const photo = galleryPhotos[index];
  function show(i) {
    setIndex(i);
    dialog.current.showModal();
    scroll.current?.stop();
  }
  function step(offset) {
    setIndex(current => (current + offset + galleryPhotos.length) % galleryPhotos.length);
  }
  return (
    <section className="section-wrap gallery" id="gallery" aria-label="Curated gallery">
      <p className="section-label">The gallery</p>
      <TextReveal as="h1" immediate className="section-title gallery-title" lines={['Celebrations in ', <em key="frame">focus.</em>]} />
      <div className="gallery-filters" role="group" aria-label="Filter photographs">
        {categories.map(name => <button key={name} type="button" aria-pressed={category === name}
          onClick={() => { setIndex(0); setCategory(name); }}>{name}</button>)}
      </div>
      <div className="gallery-grid">
        {galleryPhotos.map((item, i) => (
          <figure key={item.file}>
            <Mask className="gallery-mask">
              <button type="button" onClick={() => show(i)} aria-label={'Enlarge ' + item.title}>
                <Image src={photoUrl(item)} alt={item.alt} fill sizes="(max-width: 660px) 100vw, 48vw" />
                <span className="zoom-icon" aria-hidden="true">+</span>
              </button>
            </Mask>
            <figcaption>{item.title}</figcaption>
          </figure>
        ))}
      </div>
      <dialog className="lightbox" data-lenis-prevent ref={dialog} aria-labelledby="lightbox-caption"
        onClose={() => scroll.current?.start()}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
        }}>
        <div className="lightbox-inner">
          <button type="button" className="lightbox-close" aria-label="Close photograph" onClick={() => dialog.current.close()}>×</button>
          <div className="lightbox-image"><Image src={photoUrl(photo)} alt={photo.alt} fill sizes="95vw" /></div>
          <div className="lightbox-footer">
            <p id="lightbox-caption" aria-live="polite"><small>{sceneNumber(index)} / {String(galleryPhotos.length).padStart(2, '0')}</small>{photo.title}</p>
            {galleryPhotos.length > 1 && <div><button type="button" aria-label="Previous photograph" onClick={() => step(-1)}><Arrow direction="left" /></button>
            <button type="button" aria-label="Next photograph" onClick={() => step(1)}><Arrow direction="right" /></button></div>}
          </div>
        </div>
      </dialog>
    </section>
  );
}

