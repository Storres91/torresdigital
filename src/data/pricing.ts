import type { L } from '../i18n/types.ts';

export interface PriceLine {
  name: L;
  /** Price in COP; formatted at render. */
  cop: number;
  suffix?: L;
  note?: L;
  main?: boolean;
}

export const prices: PriceLine[] = [
  { name: { es: 'Página + Google', en: 'Página + Google' }, cop: 490_000, main: true, note: { es: '50% para empezar, 50% al entregar', en: '50% upfront, 50% on delivery' } },
  { name: { es: 'Precio fundador (primeros 3)', en: 'Founder price (first 3)' }, cop: 350_000, note: { es: 'a cambio de mostrar su página como ejemplo', en: 'in exchange for showing the site as an example' } },
  { name: { es: 'Solo Google Maps (sin página)', en: 'Google profile only (no site)' }, cop: 180_000 },
  { name: { es: 'Mantenimiento', en: 'Maintenance' }, cop: 39_000, suffix: { es: '/mes', en: '/mo' }, note: { es: 'hasta 4 cambios de precios o menú al mes', en: 'up to 4 price or menu changes a month' } },
  { name: { es: 'Dominio propio (.com/.co)', en: 'Own domain (.com/.co)' }, cop: 60_000, suffix: { es: ' + dominio', en: ' + domain' } },
  { name: { es: 'Sección extra o segundo idioma', en: 'Extra section or 2nd language' }, cop: 80_000 },
];

/** 490000 -> $490.000 (Colombian format, both languages) */
export const formatCOP = (n: number): string => '$' + n.toLocaleString('es-CO', { maximumFractionDigits: 0 });

export const included: { title: L; body: L }[] = [
  { title: { es: 'Una página para el celular', en: 'A phone-first page' }, body: { es: 'con sus precios o su menú, el horario y si está abierto en este momento. El cliente arma el pedido o escoge la hora de la cita y le llega a usted por WhatsApp.', en: 'with prices or menu, hours and a live open/closed state. Customers build an order or pick an appointment slot, and it arrives on WhatsApp.' } },
  { title: { es: 'Su perfil de Google Maps', en: 'Google Business Profile' }, body: { es: 'creado o corregido: categoría, horario, fotos, servicios y el enlace a la página.', en: 'created or fixed: category, hours, photos, services, link to the page.' } },
  { title: { es: 'Un código QR', en: 'A QR sign' }, body: { es: 'para pegar en el mostrador o la puerta: "Pida por WhatsApp" y "Califíquenos en Google".', en: 'for the counter: order on WhatsApp, review us on Google.' } },
  { title: { es: 'Una ronda de cambios', en: 'One round of changes' }, body: { es: 'durante los 7 días siguientes a la entrega.', en: 'within 7 days of delivery.' } },
];

export const steps: { title: L; body: L }[] = [
  { title: { es: 'Hablamos', en: 'We talk' }, body: { es: 'Nos escribe por WhatsApp o pasamos por el negocio. Le mostramos un ejemplo de su mismo tipo de negocio.', en: 'On WhatsApp or in person. I show a demo for the same kind of business.' } },
  { title: { es: 'Nos manda la información', en: 'Intake' }, body: { es: 'Unas pocas preguntas: precios, horario, dirección, fotos. Y el 50%.', en: 'A short questionnaire: prices, hours, address, photos. Plus the 50% deposit.' } },
  { title: { es: 'Revisamos con usted', en: 'Review' }, body: { es: 'Le mostramos la página en el celular y ajustamos lo que no le guste.', en: 'I show the page on my phone and we adjust.' } },
  { title: { es: 'Queda publicada', en: 'Live' }, body: { es: 'Paga el resto, publicamos la página, conectamos Google Maps y le entregamos el QR.', en: 'Balance paid, page published, Google profile linked, QR delivered.' } },
];
