/** Every price on the site (COP). /precios/ adds them up in the browser and /pagina-google/ prints them as a receipt. */
export const PRICE = {
  pagina: 390_000,
  google: 180_000,
  /** Página + Google together. */
  combo: 490_000,
  /** First three clients, in exchange for showing their page as an example. */
  fundador: 350_000,
  whatsapp: 80_000,
  seccion: 80_000,
  dominio: 60_000,
  mantenimiento: 39_000,
} as const;

/** 490000 -> $490.000 */
export const formatCOP = (n: number): string => (n < 0 ? '-' : '') + '$' + Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export interface Pick { pagina: boolean; google: boolean; whatsapp: boolean; secciones: number; dominio: boolean; mantenimiento: boolean }
export interface Line { name: string; amount: number; note?: string }
export interface Quote { lines: Line[]; total: number; half: number; monthly: number }

/** Turns what the visitor ticked into receipt lines. Página and Google together get the bundle price, with WhatsApp Business included. */
export function quote(p: Pick): Quote {
  const lines: Line[] = [];
  const combo = p.pagina && p.google;
  if (p.pagina) lines.push({ name: 'Página web', amount: PRICE.pagina });
  if (p.google) lines.push({ name: 'Perfil de Google Maps', amount: PRICE.google });
  if (combo) lines.push({ name: 'Descuento combo', amount: PRICE.combo - PRICE.pagina - PRICE.google });
  if (p.whatsapp) lines.push({ name: 'WhatsApp Business', amount: combo ? 0 : PRICE.whatsapp });
  if (p.secciones > 0) lines.push({ name: p.secciones > 1 ? `Secciones extra x${p.secciones}` : 'Sección extra', amount: PRICE.seccion * p.secciones });
  if (p.dominio) lines.push({ name: 'Dominio propio', amount: PRICE.dominio, note: 'más el valor del dominio, que pagas cada año a tu nombre' });
  const total = lines.reduce((s, l) => s + l.amount, 0);
  return { lines, total, half: total / 2, monthly: p.mantenimiento ? PRICE.mantenimiento : 0 };
}

/** The quote as a WhatsApp message. */
export function quoteText(q: Quote): string {
  const rows = q.lines.map((l) => `- ${l.name}: ${l.amount === 0 ? 'incluido' : formatCOP(l.amount)}`);
  if (q.monthly) rows.push(`- Mantenimiento: ${formatCOP(q.monthly)} al mes`);
  if (!rows.length) return 'Hola, vengo de torresdigital.co. Quiero saber cuánto vale lo que necesito.';
  return ['Hola, armé esta cuenta en torresdigital.co:', ...rows, ...(q.total ? [`Total: ${formatCOP(q.total)}`] : []), 'Mi negocio es '].join('\n');
}

/** Rows of the printed receipt on /pagina-google/. */
export const receipt: { name: string; price: string; note?: string; main?: boolean }[] = [
  { name: 'Página + Google', price: formatCOP(PRICE.combo), main: true, note: '50% para empezar, 50% al entregar' },
  { name: 'Precio fundador', price: formatCOP(PRICE.fundador), note: 'los 3 primeros, a cambio de mostrar su página como ejemplo' },
  { name: 'Solo la página', price: formatCOP(PRICE.pagina) },
  { name: 'Solo Google Maps', price: formatCOP(PRICE.google) },
  { name: 'WhatsApp Business', price: formatCOP(PRICE.whatsapp), note: 'sin costo con Página + Google' },
  { name: 'Mantenimiento', price: formatCOP(PRICE.mantenimiento) + '/mes', note: 'hasta 4 cambios de precios o menú al mes' },
  { name: 'Dominio propio', price: formatCOP(PRICE.dominio), note: '.com o .co, más lo que cobra el dominio cada año' },
  { name: 'Sección extra', price: formatCOP(PRICE.seccion), note: 'o la página en otro idioma' },
];

/** /pagina-google/ speaks de usted: it's the page sent to shop owners. */
export const included: { title: string; body: string }[] = [
  { title: 'Una página para el celular', body: 'con sus precios o su menú, el horario y si está abierto en este momento. El cliente arma el pedido o escoge la hora de la cita y le llega a usted por WhatsApp.' },
  { title: 'Su perfil de Google Maps', body: 'creado o corregido: categoría, horario, fotos, servicios y el enlace a la página.' },
  { title: 'Un código QR para reseñas', body: 'para el mostrador o la puerta. El cliente lo escanea y le deja su reseña en Google.' },
  { title: 'Una ronda de cambios', body: 'durante los 7 días siguientes a la entrega.' },
];

export const steps: { title: string; body: string }[] = [
  { title: 'Hablamos', body: 'Nos escribe por WhatsApp o pasamos por el negocio. Le mostramos un ejemplo de su mismo tipo de negocio.' },
  { title: 'Nos manda la información', body: 'Unas pocas preguntas: precios, horario, dirección, fotos. Y el 50%.' },
  { title: 'Revisamos con usted', body: 'Le mostramos la página en el celular y ajustamos lo que no le guste.' },
  { title: 'Queda publicada', body: 'Paga el resto, publicamos la página, conectamos Google Maps y le entregamos el QR.' },
];
