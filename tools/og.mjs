/**
 * Draws the link preview images (public/og/*.jpg and the homepage's public/og.jpg, 1200x630) from the built site, so they always match its type, colours and prices.
 * JPG on purpose: WhatsApp shows no preview for a WebP.
 *
 *   npm run build && npx astro preview &
 *   npm i --no-save playwright && node tools/og.mjs [name…]
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { formatCOP, PRICE } from '../src/data/pricing.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.BASE ?? 'http://localhost:4321';
const out = fileURLToPath(new URL('../public/og/', import.meta.url));

const phone = (id, css) => `<img class="ph" style="${css}" src="/demos/${id}-phone.webp">`;
const cards = {
  ejemplos: {
    title: 'Busca tu negocio y pruébalo',
    art: phone('unas', 'right:330px;top:120px;rotate:-9deg;width:215px') + phone('veterinaria', 'right:30px;top:120px;rotate:9deg;width:215px') + phone('barberia', 'right:170px;top:60px;width:240px'),
  },
  precios: { title: 'Arma tu cuenta', sub: 'Marca lo que necesitas y mira el total.', shot: ['/precios/', '.paper', 'width:430px;top:56px;right:64px;rotate:2deg'] },
  asistente: { title: 'Que tu WhatsApp conteste mientras atiendes', size: 66, shot: ['/asistente-whatsapp/', '#sim', 'width:410px;top:54px;right:64px;border-radius:26px'], play: ['¿Cuánto vale el corte?'] },
  cobros: { title: 'Cobra sin tener que perseguir a nadie', shot: ['/cobros/', '.try .chat', 'width:430px;top:54px;right:64px;border-radius:26px'], say: 'Le pago el viernes' },
  software: { title: 'Tu negocio ya no cabe en ese Excel', view: 440, shot: ['/software-a-medida/', '#ba', 'width:440px;top:58px;right:64px;border-radius:24px'] },
  'pagina-google': { title: 'Su negocio en Google Maps y con página propia', size: 64, sub: `${formatCOP(PRICE.combo)} en un solo pago`, art: phone('barberia', 'right:120px;top:56px;width:290px;rotate:4deg') },
  en: { brand: 'Santiago Torres', title: 'Backend that handles money, front ends people can use', size: 62, sub: 'Software developer in Medellín', art: '<img class="me" src="/santiago.webp">' },
};

/** The homepage's preview is its own first screen, without the parts that only make sense on the page. */
const home = `
  .bubble,.ask,.note,.status,nav.top{display:none!important}
  .hero{height:630px!important;min-height:0!important;padding-top:44px!important;overflow:hidden}
  .tile{animation:none!important}.t-wa,.t-bot{bottom:auto!important;top:340px!important}.t-bot{right:1%!important}`;

const css = `
  body{width:1200px;height:630px;overflow:hidden}
  .card{position:relative;width:1200px;height:630px;overflow:hidden;background:var(--co);color:#fff;isolation:isolate}
  .card .hill{position:absolute;inset:auto 0 0;z-index:-1}
  .txt{position:absolute;left:64px;top:56px;bottom:142px;width:600px;display:flex;flex-direction:column}
  .txt b{font:800 30px/1 var(--display);font-variation-settings:'wdth' 112}
  .txt h1{margin:auto 0 0;font:800 72px/.98 var(--display);font-variation-settings:'wdth' 116;letter-spacing:-.03em;text-wrap:balance}
  .txt p{margin:22px 0 0;font-size:30px;line-height:1.3}
  .txt h1:last-child{margin-bottom:0}
  .ph{position:absolute;height:auto;border:8px solid var(--night);border-radius:38px;background:var(--night);box-shadow:0 40px 60px -20px rgb(5 10 60 / .7)}
  .me{position:absolute;right:72px;top:125px;width:380px;height:380px;border-radius:50%;border:8px solid #fff;object-fit:cover}
  .shot{position:absolute;height:auto;box-shadow:0 40px 60px -20px rgb(5 10 60 / .7)}`;

const browser = await chromium.launch();
const names = process.argv.slice(2).length ? process.argv.slice(2) : ['inicio', ...Object.keys(cards)];
await Promise.all(names.map(async (name) => {
  const c = cards[name] ?? {};
  const context = await browser.newContext({ viewport: { width: c.view ?? 1200, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
  await context.route(/umami/, (r) => r.abort());
  const page = await context.newPage();
  if (name === 'inicio') {
    await page.setViewportSize({ width: 1200, height: 630 });
    await page.goto(base);
    await page.addStyleTag({ content: home });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: `${out}../og.jpg`, type: 'jpeg', quality: 82, scale: 'css' });
    return context.close();
  }
  let art = c.art ?? '';
  if (c.shot) {
    const [path, selector, style] = c.shot;
    await page.goto(base + path);
    await page.addStyleTag({ content: '.bubble{display:none!important}' });
    for (const t of c.play ?? []) await page.click(`#keys button:has-text("${t}")`);
    if (c.say) { await page.fill('#txt', c.say); await page.press('#txt', 'Enter'); }
    await page.waitForTimeout(500);
    const png = await page.locator(selector).first().screenshot();
    art = `<img class="shot" style="${style}" src="data:image/png;base64,${png.toString('base64')}">`;
  }
  // Any page of the site brings its fonts and colour variables.
  await page.goto(base + '/privacidad/');
  await page.evaluate(([html, style]) => {
    const hill = document.querySelector('.hill');
    document.body.innerHTML = html;
    document.querySelector('.card').append(hill);
    document.head.append(Object.assign(document.createElement('style'), { textContent: style }));
  }, [`<div class="card"><div class="txt"><b>${c.brand ?? 'Torres Digital'}</b><h1 style="${c.size ? `font-size:${c.size}px` : ''}">${c.title}</h1>${c.sub ? `<p>${c.sub}</p>` : ''}</div>${art}</div>`, css]);
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.screenshot({ path: `${out}${name}.jpg`, type: 'jpeg', quality: 82, scale: 'css' });
  await context.close();
}));
await browser.close();
