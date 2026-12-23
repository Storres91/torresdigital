# torresdigital.co

Site of Torres Digital, the software studio run by Santiago Torres in Medellín. Astro 7 + TypeScript, static output, self-hosted fonts, no UI framework.

## Pages

| Path | What it is |
|---|---|
| `/` | Hero with the prompt box, demo carousel, services, a chat visitors can try, founder, questions |
| `/ejemplos/` | The eight demo businesses, each linked to its live page |
| `/precios/` | Calculator that prints a receipt and sends it by WhatsApp |
| `/pagina-google/` | The "Página + Google" offer. Speaks de usted; prints on one A4 sheet |
| `/asistente-whatsapp/` | Scripted chat: what the customer sees and what reaches the owner |
| `/cobros/` | Payment reminders: real holiday and Ley 2300 calendar, real reply reader |
| `/software-a-medida/` | Excel against a panel, with a slider |
| `/privacidad/` | What the site stores (Ley 1581) |
| `/en/` | Work history for remote roles, in English |
| `404.html` | Shows the address that failed and a way out |

Every page has the floating WhatsApp button; its prefilled text says which page the person came from.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm test          # prices, texts, screenshots, holidays and reply reader (node:test)
npm run build     # type-check + build to dist/
npm run preview   # serve dist/ locally
```

Needs Node 22.23+.

## Where things live

```
src/
├─ data/        all content and prices, typed. Edit here first
│  ├─ site.ts        name, WhatsApp, email, links
│  ├─ pages.ts       menu, services and sitemap
│  ├─ pricing.ts     every price (COP), the quote maths and the printed receipt
│  ├─ demos.ts       the demo businesses
│  └─ experience.ts  work history for /en/ (only claims that are on the CV)
├─ lib/cobros.ts     holidays, send schedule and reply reader, ported from the Cartera prototype
├─ lib/hill.ts       draws the Medellín hillside at build time; components/Hill.astro places it
├─ scripts/chat.ts   the button chats on / and /asistente-whatsapp/. The answers live in each page
├─ layouts/Site.astro   <head>, link previews, analytics, footer, WhatsApp button
├─ components/       Nav, PageTop (cobalt header), Hill, WorkChat (homepage chat), EndCta, WaBubble, Receipt, DemoViewer, Footer
├─ pages/            one file per page, with its own styles and script
└─ styles/site.css   colours, type and the pieces shared by all pages
public/demos/        screenshots: <id>-desktop.webp 1280x800, <id>-phone.webp 540x1169
public/og/, og.jpg   link preview per page, made by tools/og.mjs
```

## Common edits

- **Change a price:** `PRICE` in `src/data/pricing.ts`. The calculator, the receipt and the WhatsApp message follow. Then redo the previews that show it: `node tools/og.mjs precios pagina-google` (instructions in the file).
- **Remove the founder price** once three clients used it: the `Precio fundador` row in `receipt`, and the `#founder` line in `src/pages/precios.astro`.
- **Redo the homepage's link preview:** `node tools/og.mjs inicio`.
- **Add a page:** create it with `Site` + `PageTop`, add it to `src/data/pages.ts`, add a card in `tools/og.mjs`.
- **Add a demo:** two screenshots in `public/demos/` and an entry in `src/data/demos.ts`. `npm test` fails if a screenshot is missing.

## Rules

- Demo businesses are fictional and the pages say so. No invented clients, reviews or figures.
- `og:image` must be a JPG: WhatsApp shows no preview for a WebP.
- The menu only holds links that open a page. Sections of the homepage stay out of it.
- Site copy is tú and "nosotros"; `/pagina-google/` is usted.
- Motion is CSS only, and `prefers-reduced-motion` turns it off.

## Deploy

Push to `main`: `.github/workflows/deploy.yml` builds and publishes to GitHub Pages. `public/CNAME` holds the domain. Keep the Namecheap MX/TXT records, since email forwarding depends on them.
