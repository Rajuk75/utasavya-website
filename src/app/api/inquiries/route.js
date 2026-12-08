import { createHash, randomUUID } from 'node:crypto';
import { mkdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';

const fail = (error, status = 400) => Response.json({ error }, { status });

const allowedOccasions = [
  'Pre-wedding',
  'Post-wedding',
  'Private celebrations',
  'Charity events',
];

const allowedPackages = ['classic', 'gold', 'diamond', 'not-sure'];

export async function POST(request) {
  if (Number(request.headers.get('content-length')) > 24000) {
    return fail('Your inquiry is too long.', 413);
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return fail('Please send a valid inquiry.');
  }

  if (!input || typeof input !== 'object') {
    return fail('Please send a valid inquiry.');
  }

  const str = (key) => (typeof input[key] === 'string' ? input[key].trim() : '');

  // Honeypot spam protection
  if (str('companyWebsite')) {
    return Response.json({ received: true }, { status: 201 });
  }

  const requestId = str('requestId');
  const name = str('name');
  const phone = str('phone');
  const email = str('email');
  const occasion = str('occasion');
  const date = str('date');
  const venue = str('venue');
  const guests = Number(input.guests);
  const packageId = str('packageId');
  const budget = str('budget');
  const message = str('message');

  if (!/^[0-9a-f-]{36}$/i.test(requestId)) {
    return fail('Please refresh the page and try again.');
  }
  if (!name || name.length > 120) {
    return fail('Please enter your name.');
  }
  if (!/^[+\d\s()-]{8,20}$/.test(phone)) {
    return fail('Please enter a valid WhatsApp / phone number.');
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail('Please enter a valid email address.');
  }
  if (occasion && !allowedOccasions.includes(occasion)) {
    return fail('Please select a valid event type.');
  }
  if (packageId && !allowedPackages.includes(packageId)) {
    return fail('Please select a valid package.');
  }
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return fail('Please choose a valid event date.');
  }
  if (input.guests !== '' && input.guests !== undefined && (!Number.isInteger(guests) || guests < 1 || guests > 100000)) {
    return fail('Please enter a valid approximate guest count.');
  }

  const inquiry = {
    name,
    phone,
    email,
    occasion,
    date,
    venue: venue || 'Lucknow',
    guests: Number.isInteger(guests) ? guests : null,
    packageId: packageId || 'not-sure',
    budget,
    message,
  };

  const key = createHash('sha256')
    .update(JSON.stringify([requestId, inquiry]))
    .digest('hex');
  const directory =
    process.env.UTSAVAYA_INQUIRY_DIR || path.join(process.cwd(), '.data', 'inquiries');
  const temporary = path.join(directory, `${randomUUID()}.tmp`);

  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(
      temporary,
      JSON.stringify({ ...inquiry, receivedAt: new Date().toISOString() }, null, 2),
      { flag: 'wx', mode: 0o600 }
    );
    await rename(temporary, path.join(directory, `${key}.json`));
  } catch {
    await rm(temporary, { force: true }).catch(() => {});
    return fail('Your inquiry could not be saved. Please try again.', 503);
  }

  return Response.json({ received: true }, { status: 201 });
}
