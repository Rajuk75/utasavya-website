'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { profileData } from '../constants/content';

export default function Profile() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  return (
    <section
      id="profile"
      className="relative bg-[#0e0e14] text-white py-24 sm:py-32 px-6 border-t border-white/10"
    >
      <div className="w-[min(100%-1rem,1320px)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Profile & Capabilities */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300 block mb-2">
              {profileData.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight mb-4">
              {profileData.heading}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
              {profileData.bio}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {profileData.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-4"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {fact.label}
                </div>
                <div className="font-display text-lg font-bold text-white mt-1">
                  {fact.value}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">
              Core Capabilities
            </h3>
            <ul className="space-y-2.5">
              {profileData.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-center gap-3 text-sm text-zinc-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Clean Dummy Contact Form */}
        <motion.div
          id="contact"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 rounded-3xl bg-[#15151d] border border-white/10 p-6 sm:p-8"
        >
          <h3 className="font-display text-2xl font-bold text-white mb-1.5">
            Let&apos;s connect.
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400 mb-6">
            Share a few details and I&apos;ll get back to you shortly.
          </p>

          {sent ? (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-400/30 p-6 text-center space-y-2">
              <p className="text-sm font-bold text-emerald-300">Message Sent</p>
              <p className="text-xs text-zinc-300">
                Thanks, {name}! Dummy form submitted successfully.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setEmail('');
                  setDetails('');
                }}
                className="mt-2 text-xs text-amber-300 underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Details
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell me a bit about what you're looking for..."
                  className="w-full rounded-xl bg-black/40 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-amber-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-white text-black hover:bg-amber-300 py-3 text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
