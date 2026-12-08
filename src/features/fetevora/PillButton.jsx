'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PillButton({
  href = '/enquire',
  children,
  variant = 'dark', // 'dark' | 'lime' | 'glass'
  className = '',
  type,
  onClick,
}) {
  const styles = {
    dark: {
      wrap: 'bg-[#162219] text-white hover:bg-[#1f3023]',
      badge: 'bg-[#B8D982]',
      dot: 'bg-[#162219]',
    },
    lime: {
      wrap: 'bg-[#B8D982] text-[#141E16] hover:bg-[#c5e394]',
      badge: 'bg-[#162219]',
      dot: 'bg-[#B8D982]',
    },
    glass: {
      wrap: 'bg-white/10 backdrop-blur-md border border-white/25 text-white hover:bg-white/20',
      badge: 'bg-[#B8D982]',
      dot: 'bg-[#162219]',
    },
  }[variant];

  const inner = (
    <motion.span
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex items-center justify-between gap-3.5 rounded-full pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold tracking-tight transition-colors ${styles.wrap} ${className}`}
    >
      <span>{children}</span>
      <span
        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${styles.badge}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
      </span>
    </motion.span>
  );

  if (type || onClick) {
    return (
      <button type={type || 'button'} onClick={onClick} className="inline-block">
        {inner}
      </button>
    );
  }

  if (href.startsWith('#')) {
    return (
      <a href={href} className="inline-block">
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className="inline-block">
      {inner}
    </Link>
  );
}
