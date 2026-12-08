'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { celebrationFolders } from '@/constants/utsavya';

const filterChips = [
  'All',
  'Pre-wedding',
  'Post-wedding',
  'Private celebrations',
  'Charity events',
];

export default function CatalogueClient({ initialFolder = '' }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [openFolderId, setOpenFolderId] = useState(initialFolder);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(0);

  useEffect(() => {
    if (initialFolder) {
      setOpenFolderId(initialFolder);
    }
  }, [initialFolder]);

  const activeFolder = celebrationFolders.find((f) => f.id === openFolderId) || null;

  const visibleFolders =
    activeFilter === 'All'
      ? celebrationFolders
      : celebrationFolders.filter((f) => f.slug === activeFilter);

  const photos = activeFolder ? activeFolder.photos : [];

  const nextPhoto = () => {
    if (!photos.length) return;
    setLightboxIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    if (!photos.length) return;
    setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((p) => (p + 1) % photos.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((p) => (p - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, photos.length]);

  return (
    <section className="py-12 sm:py-20 px-5 sm:px-8 max-w-[1380px] mx-auto min-h-[75vh]">
      {!activeFolder ? (
        <>
          {/* Top Heading + Filter Chips */}
          <div className="mb-10 space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
                Catalogue
              </span>
              <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#541A55]">
                Celebrations in <span>focus</span>
              </h1>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {filterChips.map((chip) => {
                const isSelected = activeFilter === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setActiveFilter(chip)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      isSelected
                        ? 'bg-[#541A55] text-white'
                        : 'bg-[#F4EBDA] text-[#241A24] hover:bg-[#EED185]'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Service Folder Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visibleFolders.map((folder, idx) => (
              <motion.div
                key={folder.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-3xl bg-[#F4EBDA]/75 border border-[#E4D9C5] p-5 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#F4EBDA] mb-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={folder.cover}
                      alt={folder.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#541A55]">
                      {folder.title}
                    </h2>
                    <span className="rounded-full bg-[#EED185] text-[#541A55] px-3 py-1 text-[11px] font-bold uppercase tracking-wider shrink-0">
                      {folder.photos.length} Photos
                    </span>
                  </div>
                  <p className="text-sm text-[#665B63] leading-relaxed">
                    {folder.shortDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setOpenFolderId(folder.id)}
                    className="inline-flex items-center justify-center rounded-full bg-[#541A55] hover:bg-[#EED185] text-white hover:text-[#541A55] px-5 py-2 text-xs font-semibold transition-colors"
                  >
                    Open
                  </button>
                  <Link
                    href={`/enquire?occasion=${encodeURIComponent(folder.slug)}`}
                    className="text-xs font-semibold uppercase tracking-wider text-[#541A55] underline underline-offset-4"
                  >
                    Enquire
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        /* Inside Folder View */
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#E4D9C5]">
            <div>
              <button
                type="button"
                onClick={() => {
                  setOpenFolderId('');
                  setLightboxIndex(null);
                }}
                className="text-xs font-bold uppercase tracking-widest text-[#541A55] hover:text-[#16271D] hover:underline mb-3 inline-block transition-colors"
              >
                Back
              </button>
              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#541A55]">
                {activeFolder.title}
              </h1>
              <p className="text-sm text-[#665B63] mt-2 max-w-2xl">
                {activeFolder.shortDesc}
              </p>
            </div>

            <Link
              href={`/enquire?occasion=${encodeURIComponent(activeFolder.slug)}`}
              className="inline-flex items-center justify-center rounded-full bg-[#541A55] hover:bg-[#EED185] text-white hover:text-[#541A55] px-5 py-2.5 text-xs font-semibold transition-colors shrink-0"
            >
              Enquire
            </Link>
          </div>

          {/* Photo Grid with Captions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, idx) => (
              <button
                key={photo.caption}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group text-left rounded-2xl bg-[#F4EBDA]/65 border border-[#E4D9C5] p-3 hover:border-[#541A55]/40 transition-colors"
              >
                <div className="rounded-xl overflow-hidden aspect-[4/3] bg-[#F4EBDA] mb-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-xs sm:text-sm font-medium text-[#241A24] px-1 pb-1">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href={`/enquire?occasion=${encodeURIComponent(activeFolder.slug)}`}
              className="inline-flex items-center justify-center rounded-full bg-[#541A55] hover:bg-[#EED185] text-white hover:text-[#541A55] px-6 py-3 text-xs font-semibold transition-colors"
            >
              Enquire
            </Link>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox with Prev/Next & Mobile Swipe */}
      {lightboxIndex !== null && photos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const delta = e.changedTouches[0].clientX - touchStartX.current;
            if (delta < -40) nextPhoto();
            if (delta > 40) prevPhoto();
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 rounded-full bg-white/15 hover:bg-white/25 text-white w-10 h-10 flex items-center justify-center text-lg font-bold"
          >
            ✕
          </button>

          <button
            type="button"
            onClick={prevPhoto}
            aria-label="Previous photo"
            className="hidden sm:flex rounded-full bg-white/15 hover:bg-white/25 text-white w-11 h-11 items-center justify-center text-xl mr-4 shrink-0"
          >
            ←
          </button>

          <div className="max-w-4xl w-full text-center space-y-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].caption}
              className="max-h-[76vh] w-auto mx-auto rounded-2xl object-contain"
            />
            <p className="text-sm text-white/90">{photos[lightboxIndex].caption}</p>
            <div className="flex sm:hidden items-center justify-center gap-4 pt-1">
              <button
                type="button"
                onClick={prevPhoto}
                className="rounded-full bg-white/15 text-white px-4 py-1.5 text-xs"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                className="rounded-full bg-white/15 text-white px-4 py-1.5 text-xs"
              >
                Next →
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={nextPhoto}
            aria-label="Next photo"
            className="hidden sm:flex rounded-full bg-white/15 hover:bg-white/25 text-white w-11 h-11 items-center justify-center text-xl ml-4 shrink-0"
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}
