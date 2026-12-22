export interface Demo {
  /** Matches public/demos/<id>-desktop.webp, <id>-phone.webp and the live copy's path. */
  id: string;
  /** Kind of business, as the owner would say it. */
  trade: string;
  tradeEn: string;
  /** Fictional business name shown in the demo. */
  name: string;
  /** What the customer does on the page. */
  does: string;
  doesEn: string;
}

export const demos: Demo[] = [
  { id: 'barberia', trade: 'Barbería', tradeEn: 'Barber', name: 'Barbería La Navaja 80', does: 'El cliente elige servicio y hora, y llega el turno por WhatsApp.', doesEn: 'appointment booking' },
  { id: 'almuerzos', trade: 'Almuerzos', tradeEn: 'Lunch spot', name: 'El Fogón de la 80', does: 'Menú del día con pedido y total listo para enviar.', doesEn: 'order with total' },
  { id: 'veterinaria', trade: 'Veterinaria', tradeEn: 'Vet', name: 'Veterinaria Bigotes', does: 'Reserva de citas y servicios, abierto o cerrado en vivo.', doesEn: 'appointment booking' },
  { id: 'panaderia', trade: 'Panadería', tradeEn: 'Bakery', name: 'La Espiga de Calasanz', does: 'Pedidos con carrito para recoger o domicilio.', doesEn: 'order with total' },
  { id: 'taller', trade: 'Taller', tradeEn: 'Mechanic', name: 'Taller Mecánico Los Colores', does: 'Cada servicio con su botón para preguntar precio.', doesEn: 'ask per service' },
  { id: 'unas', trade: 'Uñas', tradeEn: 'Nails', name: 'Estudio de Uñas Coral', does: 'Reserva de citas por servicio y duración.', doesEn: 'appointment booking' },
  { id: 'odontologia', trade: 'Odontología', tradeEn: 'Dentist', name: 'Consultorio Dental Sonría', does: 'Citas, tratamientos y ubicación clara.', doesEn: 'appointment booking' },
  { id: 'gimnasio', trade: 'Gimnasio', tradeEn: 'Gym', name: 'Gimnasio Fuerza 80', does: 'Reserva de clases y planes.', doesEn: 'class booking' },
];

export const demoImage = (id: string, kind: 'desktop' | 'phone'): string => `/demos/${id}-${kind}.webp`;
/** Screenshot sizes in pixels, for the width/height attributes. */
export const shot = { desktop: [1280, 800], phone: [540, 1169] } as const;

/** Public copies of the demos (repo Storres91/demos on GitHub Pages). */
export const demoLive = (id: string): string => `https://ejemplos.torresdigital.co/${id}/`;
