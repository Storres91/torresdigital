import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { demos } from '../src/data/demos.ts';
import { prices, included, steps, formatCOP } from '../src/data/pricing.ts';
import { roles } from '../src/data/experience.ts';
import { site, formatPhone } from '../src/data/site.ts';

const both = (l: { es: string; en: string }) => l.es.trim() !== '' && l.en.trim() !== '';

test('every demo has both screenshots', () => {
  for (const d of demos) {
    for (const kind of ['desktop', 'phone']) {
      assert.ok(existsSync(new URL(`../public/demos/${d.id}-${kind}.webp`, import.meta.url)), `${d.id} ${kind}`);
    }
  }
});

test('all copy exists in Spanish and English', () => {
  for (const d of demos) assert.ok(both(d.label) && both(d.mode), d.id);
  for (const p of prices) assert.ok(both(p.name), p.name.es);
  for (const x of [...included, ...steps]) assert.ok(both(x.title) && both(x.body), x.title.es);
  for (const r of roles) assert.ok(both(r.title) && both(r.when) && r.points.every(both), r.title.es);
});

test('prices format the Colombian way', () => {
  assert.equal(formatCOP(490000), '$490.000');
  assert.equal(formatCOP(39000), '$39.000');
});

test('contact details are well formed when set', () => {
  if (site.whatsapp) assert.match(site.whatsapp, /^57\d{10}$/);
  if (site.email) assert.match(site.email, /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
  assert.equal(formatPhone('573001234567'), '300 123 4567');
});
