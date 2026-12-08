'use client';

import { motion } from 'framer-motion';

export function EyebrowPill({ children, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] ${
        dark
          ? 'bg-white/10 text-white border border-white/15'
          : 'bg-[#E2EEC8] text-[#141E16]'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          dark ? 'bg-[#B8D982]' : 'bg-[#374D32]'
        }`}
      />
      <span>{children}</span>
    </span>
  );
}

export default function SectionHeader({
  eyebrow,
  headingPrefix,
  headingItalic,
  headingSuffix,
  description,
  cta,
  dark = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-14"
    >
      <div className="lg:col-span-7 space-y-4">
        <EyebrowPill dark={dark}>{eyebrow}</EyebrowPill>
        <h2
          className={`font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] uppercase ${
            dark ? 'text-white' : 'text-[#141E16]'
          }`}
        >
          {headingPrefix}{' '}
          {headingItalic && (
            <span
              className={`font-serif italic font-normal lowercase tracking-normal ${
                dark ? 'text-[#B8D982]' : 'text-[#4B6B3C]'
              }`}
            >
              {headingItalic}
            </span>
          )}{' '}
          {headingSuffix}
        </h2>
      </div>

      {(description || cta) && (
        <div className="lg:col-span-5 space-y-4">
          {description && (
            <p
              className={`text-sm sm:text-base leading-relaxed ${
                dark ? 'text-[#B8C2B7]' : 'text-[#6B7068]'
              }`}
            >
              {description}
            </p>
          )}
          {cta && <div>{cta}</div>}
        </div>
      )}
    </motion.div>
  );
}
