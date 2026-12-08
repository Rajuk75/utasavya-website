'use client';

import { useEffect, useRef, useState } from 'react';
import { cities, todayInIndia } from '@/lib/inquiries';
import { Arrow, Flower } from '@/components/layout/Brand';
import { addOns, occasions, packages, formatPrice } from '@/content/catalogue';
import { TextReveal } from '@/components/motion/Reveals';

function Choice({ label, name, options, value = '', prompt = 'Please select', required = false }) {
  return (
    <div><label htmlFor={'inquiry-' + name}>{label}</label>
      <select id={'inquiry-' + name} name={name} defaultValue={value} required={required}>
        <option value="" disabled={required}>{prompt}</option>
        {options.map(option => <option key={option.id} value={option.id}>{option.name}</option>)}
      </select>
    </div>
  );
}

export default function Reserve({ initialPackage, initialOccasion, initialExtras }) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [today, setToday] = useState('');
  const requestId = useRef(null);
  const receipt = useRef(null);
  const submitting = useRef(false);
  useEffect(() => { setToday(todayInIndia()); }, []);
  useEffect(() => { if (status === 'saved') receipt.current?.focus(); }, [status]);

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    const data = new FormData(event.currentTarget);
    const values = { ...Object.fromEntries(data), addOns: data.getAll('addOns') };
    setStatus('sending');
    setError('');
    try {
      requestId.current ??= crypto.randomUUID();
      const response = await fetch('/api/inquiries', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, requestId: requestId.current }),
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || 'Your inquiry could not be saved. Please try again.');
      }
      setStatus('saved');
      requestId.current = null;
    } catch (err) {
      setError(err instanceof TypeError ? 'Please check your connection and try again.' : err.message);
      setStatus('idle');
    } finally { submitting.current = false; }
  }
  return (
    <section id="reserve" className="reserve" aria-label="Book a consultation">
      <div className="section-wrap reserve-layout">
        <div className="reserve-intro">
          <Flower className="reserve-flower" />
          <p className="section-label">Book a consultation</p>
          <TextReveal as="h1" immediate className="section-title" lines={['Tell us about', <em key="event">your celebration.</em>]} />
          <p>Tell us about your rasam, reception or birthday. Choose a package if you have one in mind, and share the details that matter to your family.</p>
        </div>
        {status === 'saved' ? (
          <div className="receipt" ref={receipt} tabIndex="-1">
            <h3>Thank you for your inquiry.</h3>
            <p>Your celebration details have been received.</p>
            <button type="button" className="text-link" onClick={() => setStatus('idle')}>Start another inquiry <Arrow /></button>
          </div>
        ) : (
          <form onSubmit={submit} className="inquiry-form">
            <fieldset disabled={status === 'sending'}>
              <label>Your name<input name="name" autoComplete="name" required maxLength="120" placeholder="Full name" /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="254" placeholder="you@example.com" /></label>
              <Choice name="occasion" label="Occasion" required value={initialOccasion} options={occasions.map(name => ({ id: name, name }))} />
              <Choice name="packageId" label="Decor package" value={initialPackage} prompt="Help me choose"
                options={packages.map(item => ({ id: item.id, name: item.name + ' · ' + formatPrice(item.price) }))} />
              <label>Event date<input name="date" type="date" min={today} required /></label>
              <div><label htmlFor="inquiry-city">City</label><select id="inquiry-city" name="city" defaultValue="" required><option value="" disabled>Select a city</option>{cities.map(city => <option key={city}>{city}</option>)}</select></div>
              <label className="form-wide">Guest count<input name="guests" type="number" inputMode="numeric" min="1" max="100000" step="1" placeholder="Estimated number of guests" required /></label>
              <fieldset className="addon-options form-wide"><legend>Optional add-ons</legend>
                {addOns.map(item => <label key={item.id}><input type="checkbox" name="addOns" value={item.id} defaultChecked={initialExtras.includes(item.id)} />{item.name}</label>)}
              </fieldset>
              <label className="form-wide">Your vision<textarea name="vision" rows="3" maxLength="3000" required placeholder="Tell us what you’re imagining…" /></label>
            </fieldset>
            {error && <p role="alert" className="form-error">{error}</p>}
            <button className="button button-wine" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending inquiry…' : 'Send inquiry'} <Arrow /></button>
          </form>
        )}
      </div>
    </section>
  );
}

