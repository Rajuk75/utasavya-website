import { createHash, randomUUID } from 'node:crypto';
import { mkdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { cities, todayInIndia } from '@/lib/inquiries';

import { packages, occasions, addOns } from '@/content/catalogue';

export const runtime = 'nodejs';

const fail = (error, status = 400) => Response.json({ error }, { status });

export async function POST(request) {
  if (Number(request.headers.get('content-length')) > 24000) return fail('Your inquiry is too long.', 413);
  let input;
  try { input = await request.json(); } catch { return fail('Please send a valid inquiry.'); }
  if (!input || typeof input !== 'object') return fail('Please send a valid inquiry.');
  const string = key => typeof input[key] === 'string' ? input[key].trim() : '';
  const requestId = string('requestId');
  const name = string('name'), email = string('email'), date = string('date');
  const city = string('city'), vision = string('vision'), guests = Number(input.guests);
  if (!/^[0-9a-f-]{36}$/i.test(requestId)) return fail('Please refresh the page and try again.');
  if (!name || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter your name and a valid email address.');
  const day = new Date(date + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date || date < todayInIndia()) return fail('Choose today or a future event date.');
  if (!cities.includes(city) || !Number.isInteger(guests) || guests < 1 || guests > 100000) return fail('Select a city and enter a valid guest count.');
  if (!vision || vision.length > 3000) return fail('Please describe your vision in up to 3,000 characters.');

  const occasion = string('occasion'), packageId = string('packageId');
  const extras = input.addOns ?? [];
  if (occasion && !occasions.includes(occasion)) return fail('Select a listed occasion.');
  if (packageId && !packages.some(item => item.id === packageId)) return fail('Select a listed package.');
  if (!Array.isArray(extras) || extras.some(id => !addOns.some(item => item.id === id))) return fail('Select listed add-ons.');
  const inquiry = { name, email, date, city, guests, vision, occasion, packageId, addOns: [...new Set(extras)].sort() };
  const key = createHash('sha256').update(JSON.stringify([requestId, inquiry])).digest('hex');
  const directory = process.env.UTSAVAYA_INQUIRY_DIR || path.join(process.cwd(), '.data', 'inquiries');
  const temporary = path.join(directory, randomUUID() + '.tmp');
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(temporary, JSON.stringify({ ...inquiry, receivedAt: new Date().toISOString() }), { flag: 'wx', mode: 0o600 });
    await rename(temporary, path.join(directory, key + '.json'));
  } catch {
    await rm(temporary, { force: true }).catch(() => {});
    return fail('Your inquiry could not be saved. Please try again.', 503);
  }
  return Response.json({ received: true }, { status: 201 });
}

