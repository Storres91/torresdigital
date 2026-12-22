/** Contact details and links, used by every page. */
export const site = {
  name: 'Santiago Torres',
  brand: 'Torres Digital',
  url: 'https://torresdigital.co',
  city: 'Medellín, Colombia',
  /** Country code + number, digits only. */
  whatsapp: '573334332618',
  /** Any @torresdigital.co address forwards to Gmail. */
  email: 'santiago@torresdigital.co',
  photo: '/santiago.webp',
  github: 'Storres91',
  linkedin: 'storres91',
} as const;

/** Each page passes its own text, so the chat itself shows where the person came from. */
export const waLink = (text = 'Hola, vengo de torresdigital.co'): string =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/** 573001234567 -> 300 123 4567 */
export const formatPhone = (digits: string): string =>
  digits.replace(/^57/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
