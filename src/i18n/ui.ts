import type { L } from './types.ts';

/** Short interface strings. Longer copy lives next to its data in src/data/. */
export const ui = {
  nav: {
    work: { es: 'Trabajo', en: 'Work' },
    pricing: { es: 'Precios', en: 'Pricing' },
    experience: { es: 'Experiencia', en: 'Experience' },
    contact: { es: 'Contacto', en: 'Contact' },
  },
  hero: {
    lede: {
      es: 'Hago páginas para negocios de Medellín que reciben pedidos y citas por WhatsApp, y los dejo bien puestos en Google Maps. Antes, dos años y medio de backend en Mercado Libre.',
      en: "Software developer in Medellín. Backend with Java/Spring and Node.js, front end with React. Two and a half years on Mercado Libre's billing team; now building for local businesses and taking remote work.",
    },
    wa: { es: 'Escribir por WhatsApp', en: 'Message on WhatsApp' },
    second: { es: 'Ver precios', en: 'See experience' },
    langs: { es: 'Español nativo · inglés C1', en: 'Spanish native · English C1' },
    clock: { es: 'Hora local:', en: 'Local time:' },
    demosNote: { es: 'Demos con negocios y datos ficticios.', en: 'Demos with fictional businesses and data.' },
  },
  pricing: {
    title: { es: 'Página + Google, por un solo pago', en: 'Local package: website + Google profile' },
    sub: {
      es: 'Para negocios que hoy dependen de que el cliente los encuentre por Instagram o le pregunte a un vecino.',
      en: 'Sold to neighbourhood businesses in Medellín, priced in pesos. For remote software work, see experience above and write me for a quote.',
    },
    receiptSub: { es: 'Medellín · precios en pesos (COP)', en: 'Medellín · prices in Colombian pesos (COP)' },
    payment: { es: 'Pago por Nequi, Bre-B o Bancolombia', en: 'Paid via Nequi, Bre-B or Bancolombia' },
    included: { es: 'Qué recibe', en: "What's included" },
    exclusions: {
      es: 'No hago tiendas en línea con pagos con tarjeta, inventarios ni manejo de redes sociales. Tampoco prometo un número de clientes ni un puesto en Google.',
      en: 'No card payments, inventory systems or social media management.',
    },
  },
  process: {
    title: { es: 'Lista en 48 horas', en: 'Delivered in 48 hours' },
    sub: {
      es: 'Las 48 horas cuentan desde que llegan el primer pago, las respuestas y las fotos.',
      en: 'The clock starts once the deposit, answers and photos arrive.',
    },
  },
  experience: {
    title: { es: 'Antes de los negocios locales, backend', en: 'Backend developer, 2021 to now' },
    sub: {
      es: 'Desarrollador de software, antes en Mercado Libre. Estudié Ingeniería de Sistemas en la Universidad EIA con beca completa (2020–2023, sin terminar). Si busca a alguien para un proyecto de software, también trabajo remoto.',
      en: 'Studied Systems and Computer Engineering at EIA University, Medellín (2020–2023, full scholarship, did not finish). Open to remote contract and full-time roles.',
    },
  },
  stack: { title: { es: 'Con qué trabajo', en: 'Tools' } },
  contact: {
    title: { es: 'Hablemos', en: 'Get in touch' },
    sub: {
      es: 'Por WhatsApp respondo más rápido. Si prefiere, nos vemos en su negocio.',
      en: "Email or LinkedIn for remote work. I'm on Colombia time (UTC−5).",
    },
    email: { es: 'Correo', en: 'Email' },
    pending: { es: 'pendiente', en: 'pending' },
  },
  footer: {
    built: {
      es: 'Hecho con Astro y TypeScript. Sin JavaScript de más: la página carga en un celular sencillo.',
      en: 'Built with Astro and TypeScript. Ships almost no JavaScript, so it loads fast on a cheap phone.',
    },
  },
  meta: {
    description: {
      es: 'Santiago Torres, desarrollador de software en Medellín. Páginas con Google Maps y pedidos por WhatsApp para negocios locales, y desarrollo backend (Java/Spring, Node.js, React).',
      en: 'Santiago Torres, software developer in Medellín, Colombia. Backend (Java/Spring, Node.js), React, and websites for local businesses.',
    },
  },
} satisfies Record<string, Record<string, L>>;
