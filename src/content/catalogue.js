export const packages = [
  { id: 'classic', name: 'Classic', price: 18500, features: [
    'Basic backdrop', 'Main gate decor', 'Single seating',
  ] },
  { id: 'gold', name: 'Gold', price: 24000, features: [
    'Themed backdrop', 'Ambience decor', 'Main seating', 'Gadda or chair seating (25)',
    'Main gate decor', 'Single seating', 'Gate decor', 'Selfie props', 'DJ, host and choreographer',
  ] },
  { id: 'diamond', name: 'Diamond', price: 42000, features: [
    'Custom backdrop', 'Ambience decor', 'Main seating', 'Gadda or chair seating (50)',
    'Main gate decor', 'Single seating', 'Gate decor', 'Selfie booth', 'DJ, host and choreographer',
    '50 return gifts', 'Event management volunteer', 'Photography and videography',
  ] },
];

export const addOns = [
  { id: 'mirror-entry', name: 'Mirror entry', detail: 'A reflective walkway for the guest of honour.' },
  { id: 'flower-shower', name: 'Flower shower', detail: 'A shower of petals timed to your entrance.' },
  { id: 'reel-shooting', name: 'Reel shooting', detail: 'Short vertical films of the moments you choose.' },
  { id: 'aarti-entry', name: 'Aarti entry', detail: 'A traditional welcome with a decorated aarti thali.' },
];

export const occasions = ['Wedding', 'Haldi or mehendi', 'Sangeet', 'Reception', 'Birthday', 'Other celebration'];
export const formatPrice = value => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(value);

export function enquiryHref({ occasion, packageId, extras = [] } = {}) {
  const query = new URLSearchParams();
  if (occasion) query.set('occasion', occasion);
  if (packageId) query.set('package', packageId);
  extras.forEach(id => query.append('addon', id));
  return '/enquire' + (query.size ? '?' + query.toString() : '');
}
