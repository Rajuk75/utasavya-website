'use client';

import { useState } from 'react';
import { siteConfig } from '@/constants/utsavya';

const eventTypes = [
  'Pre-wedding',
  'Post-wedding',
  'Private celebrations',
  'Charity events',
];

const packageOptions = [
  { value: 'classic', label: 'Classic (₹18,500)' },
  { value: 'gold', label: 'Gold (₹24,000)' },
  { value: 'diamond', label: 'Diamond (₹42,000)' },
  { value: 'not-sure', label: 'Not sure yet' },
];

export default function Reserve({ initialPackage = '', initialOccasion = '' }) {
  const [requestId] = useState(() =>
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : '00000000-0000-4000-8000-000000000000'
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState(
    eventTypes.includes(initialOccasion) ? initialOccasion : 'Pre-wedding'
  );
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [guests, setGuests] = useState('');
  const [packageId, setPackageId] = useState(initialPackage || 'not-sure');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId,
          name,
          phone,
          email,
          occasion,
          date,
          venue,
          guests: guests ? Number(guests) : '',
          packageId,
          budget,
          message,
          companyWebsite: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit inquiry.');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const whatsappHref = `https://wa.me/${siteConfig.phones[0].raw}?text=${encodeURIComponent(
    `Hello Utsavya Celebrations!\nName: ${name || '-'}\nPhone: ${phone || '-'}\nEvent: ${occasion}\nDate: ${date || '-'}\nLucknow Venue/Area: ${venue || '-'}\nGuests: ${guests || '-'}\nPackage: ${packageId}\nBudget: ${budget || '-'}\nMessage: ${message || '-'}`
  )}`;

  return (
    <section className="py-14 sm:py-20 px-5 sm:px-8 max-w-[1380px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Reassurance & Direct Lucknow Contact */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block">
            Plan Your Event
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#541A55] leading-[1.08]">
            Tell us about <span>your celebration.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#665B63] leading-relaxed">
            Share your dates, preferred area in Lucknow, and vision. Our team replies personally within 24–48 hours with calm next steps.
          </p>

          <div className="rounded-3xl bg-[#F4EBDA] border border-[#E4D9C5] p-6 space-y-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#541A55]">
                Direct WhatsApp &amp; Phone
              </div>
              <div className="mt-1.5 space-y-1 text-sm font-medium text-[#241A24]">
                {siteConfig.phones.map((p) => (
                  <a
                    key={p.raw}
                    href={`https://wa.me/${p.raw}`}
                    target="_blank"
                    rel="noreferrer"
                    className="block hover:text-[#541A55] underline underline-offset-4"
                  >
                    {p.display}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#541A55]">
                Email
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm font-medium text-[#241A24] hover:text-[#541A55] underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#541A55]">
                Service Area
              </div>
              <p className="text-sm text-[#665B63] mt-0.5">
                Lucknow, Uttar Pradesh (Gomti Nagar, Hazratganj, Shaheed Path &amp; heritage lawns)
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Lead Enquiry Form */}
        <div className="lg:col-span-7 rounded-3xl bg-[#F4EBDA]/60 border border-[#E4D9C5] p-6 sm:p-10">
          {submitted ? (
            <div className="rounded-2xl bg-[#FDF8EC] border border-[#EED185] p-8 text-center space-y-3">
              <h2 className="font-display text-3xl font-bold text-[#541A55]">
                Thank you, {name}!
              </h2>
              <p className="text-sm text-[#665B63] max-w-md mx-auto leading-relaxed">
                Your enquiry for <strong className="text-[#241A24]">{occasion}</strong> has been received by Utsavya Celebrations. We will reach out shortly on WhatsApp and email.
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#16271D] hover:bg-[#541A55] text-white px-5 py-2.5 text-xs font-semibold transition-colors"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-[#541A55] text-[#541A55] hover:bg-[#541A55] hover:text-white px-5 py-2.5 text-xs font-semibold transition-colors"
                >
                  New Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot field for spam protection */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Your Name <span className="text-[#541A55]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Phone (WhatsApp number) <span className="text-[#541A55]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Email <span className="text-[#541A55]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Type of event
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  >
                    {eventTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Event date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Venue / area in Lucknow
                  </label>
                  <input
                    type="text"
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="e.g. Gomti Nagar, Hazratganj"
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Approx. guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder="e.g. 200"
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Preferred package
                  </label>
                  <select
                    value={packageId}
                    onChange={(e) => setPackageId(e.target.value)}
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  >
                    {packageOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                    Budget range (optional)
                  </label>
                  <input
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="e.g. ₹3L – ₹6L"
                    className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#241A24] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share any rituals, decor ideas, or questions..."
                  className="w-full rounded-xl bg-[#FDF8EC] border border-[#E4D9C5] px-3.5 py-2.5 text-sm text-[#241A24] focus:outline-none focus:border-[#541A55] resize-none"
                />
              </div>

              {error && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 rounded-full bg-[#541A55] hover:bg-[#EED185] disabled:opacity-60 text-white hover:text-[#541A55] py-3 px-6 text-xs font-semibold transition-colors"
                >
                  {loading ? 'Sending...' : 'Submit'}
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#16271D] hover:bg-[#541A55] text-white py-3 px-6 text-xs font-semibold transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
