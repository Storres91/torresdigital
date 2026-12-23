import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { demos } from '../src/data/demos.ts';
import { PRICE, formatCOP, quote, quoteText } from '../src/data/pricing.ts';
import { indexed, mainLinks, services } from '../src/data/pages.ts';
import { site, formatPhone, waLink } from '../src/data/site.ts';

const none = { pagina: false, google: false, whatsapp: false, secciones: 0, dominio: false, mantenimiento: false };
const file = (p: string) => new URL(`../${p}`, import.meta.url);

test('every demo has both screenshots', () => {
  for (const d of demos) for (const kind of ['desktop', 'phone']) assert.ok(existsSync(file(`public/demos/${d.id}-${kind}.webp`)), `${d.id} ${kind}`);
});

test('every page in the menu and sitemap exists', () => {
  for (const p of indexed) {
    const name = p.replace(/^\/|\/$/g, '') || 'index';
    assert.ok(existsSync(file(`src/pages/${name}.astro`)) || existsSync(file(`src/pages/${name}/index.astro`)), p);
  }
});

test('the menu starts at the homepage and only opens pages', () => {
  assert.equal(mainLinks[0]?.href, '/');
  for (const l of [...mainLinks, ...services]) assert.ok(indexed.includes(l.href), l.href);
});

test('prices format the Colombian way', () => {
  assert.equal(formatCOP(490_000), '$490.000');
  assert.equal(formatCOP(-80_000), '-$80.000');
  assert.equal(formatCOP(0), '$0');
});

test('page and Google together cost the bundle price, with WhatsApp Business included', () => {
  const q = quote({ ...none, pagina: true, google: true, whatsapp: true });
  assert.equal(q.total, PRICE.combo);
  assert.equal(q.half, 245_000);
  assert.equal(q.lines.find((l) => l.name === 'WhatsApp Business')?.amount, 0);
});

test('without the bundle everything is charged on its own', () => {
  assert.equal(quote({ ...none, google: true, whatsapp: true }).total, 260_000);
  assert.equal(quote({ ...none, pagina: true, secciones: 2, dominio: true }).total, 610_000);
});

test('maintenance is monthly and never part of the total', () => {
  const q = quote({ ...none, pagina: true, mantenimiento: true });
  assert.equal(q.total, PRICE.pagina);
  assert.equal(q.monthly, PRICE.mantenimiento);
  assert.match(quoteText(q), /Mantenimiento: \$39\.000 al mes/);
});

test('contact details are well formed', () => {
  assert.match(site.whatsapp, /^57\d{10}$/);
  assert.match(site.email, /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i);
  assert.equal(formatPhone('573001234567'), '300 123 4567');
  assert.equal(waLink('a b&c'), `https://wa.me/${site.whatsapp}?text=a%20b%26c`);
});
