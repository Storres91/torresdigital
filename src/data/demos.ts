import type { L } from '../i18n/types.ts';

export interface Demo {
  /** Matches public/demos/<id>-desktop.webp and <id>-phone.webp */
  id: string;
  label: L;
  /** Fictional business name shown in the demo. */
  name: string;
  /** What the customer does on the page. */
  mode: L;
}

const book: L = { es: 'reserva de citas', en: 'appointment booking' };
const cart: L = { es: 'pedido con total', en: 'order cart' };

export const demos: Demo[] = [
  { id: 'barberia', label: { es: 'Barbería', en: 'Barber' }, name: 'Barbería La Navaja 80', mode: { es: 'reserva de turnos', en: 'appointment booking' } },
  { id: 'almuerzos', label: { es: 'Almuerzos', en: 'Lunch spot' }, name: 'El Fogón de la 80', mode: cart },
  { id: 'veterinaria', label: { es: 'Veterinaria', en: 'Vet' }, name: 'Veterinaria Bigotes', mode: book },
  { id: 'panaderia', label: { es: 'Panadería', en: 'Bakery' }, name: 'La Espiga de Calasanz', mode: cart },
  { id: 'taller', label: { es: 'Taller', en: 'Mechanic' }, name: 'Taller Mecánico Los Colores', mode: { es: 'preguntar por servicio', en: 'ask per service' } },
  { id: 'unas', label: { es: 'Uñas', en: 'Nails' }, name: 'Estudio de Uñas Coral', mode: book },
  { id: 'odontologia', label: { es: 'Odontología', en: 'Dentist' }, name: 'Consultorio Dental Sonría', mode: book },
  { id: 'gimnasio', label: { es: 'Gimnasio', en: 'Gym' }, name: 'Gimnasio Fuerza 80', mode: { es: 'reserva de clases', en: 'class booking' } },
];

export const demoImage = (id: string, kind: 'desktop' | 'phone'): string => `/demos/${id}-${kind}.webp`;

/** Public copies of the demos (repo Storres91/demos on GitHub Pages). */
export const demoLive = (id: string): string => `https://ejemplos.torresdigital.co/${id}/`;
