/**
 * Personal details. Fill in the blanks before deploying.
 * Empty values are hidden on the page and shown as "pendiente".
 */
export const site = {
  name: 'Santiago Torres',
  brand: 'Torres Digital',
  url: 'https://torresdigital.co',
  city: 'Medellín, Colombia',
  timeZone: 'America/Bogota',
  /** Country code + number, digits only. Example: '573001234567'. */
  whatsapp: '573334332618',
  /** Example: 'hola@torresdigital.co'. */
  email: 'santiago@torresdigital.co',
  /** Square photo placed in public/, e.g. '/santiago.webp'. Empty shows initials. */
  photo: '/santiago.webp',
  github: 'Storres91',
  linkedin: 'storres91',
  /** Text pre-filled in the WhatsApp chat. */
  whatsappGreeting: 'Hola Santiago, vi tu página torresdigital.co',
} as const;

export const whatsappLink = (): string | null =>
  site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappGreeting)}`
    : null;

/** 573001234567 -> 300 123 4567 */
export const formatPhone = (digits: string): string =>
  digits.replace(/^57/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
