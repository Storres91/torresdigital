/** The pages of the site: menu, footer and sitemap all read from here. */
export interface PageLink { href: string; label: string; note?: string }

export const services: (PageLink & { price: string; priceNote?: string; body: string })[] = [
  { href: '/pagina-google/', label: 'Página + Google', note: 'Página propia y perfil en Maps', price: '490.000 COP', priceNote: 'mitad al empezar', body: 'Pedidos o reservas a tu WhatsApp, ficha de Google Maps y un QR para pedir reseñas en el local.' },
  { href: '/asistente-whatsapp/', label: 'Asistente de WhatsApp', note: 'Contesta y agenda por ti', price: 'Según alcance', body: 'Responde preguntas, toma pedidos y agenda citas. Lo difícil te lo pasa a ti.' },
  { href: '/cobros/', label: 'Cobros automáticos', note: 'Recordatorios de pago', price: 'Según alcance', body: 'Recordatorios de pago a tus clientes y un panel con quién ya pagó.' },
  { href: '/software-a-medida/', label: 'Software a medida', note: 'Lo que hoy llevas en Excel', price: 'Según alcance', body: 'Paneles, integraciones y apps para lo que hoy haces a mano o en Excel.' },
];

export const mainLinks: PageLink[] = [
  { href: '/ejemplos/', label: 'Ejemplos' },
  { href: '/precios/', label: 'Precios' },
  { href: '/#como', label: 'Cómo trabajamos' },
  { href: '/#preguntas', label: 'Preguntas' },
];

/** Everything Google should index. */
export const indexed: string[] = ['/', '/ejemplos/', '/precios/', ...services.map((s) => s.href), '/en/', '/privacidad/'];
