'use client';

import Link from 'next/link';
import { useState } from 'react';
import { packages, addOns, enquiryHref, formatPrice } from '@/content/catalogue';
import { Arrow, Flower } from '@/components/layout/Brand';

export default function PackagePlanner({ occasion }) {
  const [selected, setSelected] = useState('');
  const [extras, setExtras] = useState([]);
  const chosen = packages.find(item => item.id === selected);
  function toggleExtra(id) {
    setExtras(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  }
  return (
    <section className="section-wrap package-planner">
      <p className="section-label">Decor packages</p>
      <h1 className="section-title">Choose your <em>setting.</em></h1>
      <p className="package-intro">Compare the decor, seating and entertainment in each package. You can send your selection to our team with your event details.</p>
      <fieldset className="package-grid"><legend className="sr-only">Choose a decor package</legend>
        {packages.map(item => (
          <label className={'package-card package-' + item.id} key={item.id}>
            <span className="package-top"><Flower /><input type="radio" name="decor-package" value={item.id}
              aria-label={'Select ' + item.name} checked={selected === item.id} onChange={() => setSelected(item.id)} /></span>
            <span className="package-name">{item.name}</span><strong>{formatPrice(item.price)}</strong>
            <span className="features" role="list">{item.features.map(feature => <span role="listitem" key={feature}>{feature}</span>)}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="extras-panel"><legend>Add-ons</legend>
        <p>Select any extras you’d like us to quote.</p><div className="extra-grid">
          {addOns.map(item => (
            <label key={item.id}><input type="checkbox" checked={extras.includes(item.id)} onChange={() => toggleExtra(item.id)} />
              <span><strong>{item.name}</strong><small>{item.detail}</small></span></label>
          ))}
        </div>
      </fieldset>
      <div className="selection-summary">
        <div aria-live="polite"><p>{chosen ? chosen.name + ' · ' + formatPrice(chosen.price) : 'Package to be decided'}</p>
          {extras.length > 0 && <small>{addOns.filter(item => extras.includes(item.id)).map(item => item.name).join(' · ')}</small>}
        </div>
        <Link className="button button-wine" href={enquiryHref({ occasion, packageId: selected, extras })}>Enquire about this selection <Arrow /></Link>
      </div>
    </section>
  );
}
