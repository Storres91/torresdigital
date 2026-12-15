import type { L } from '../i18n/types.ts';

/** What changes for the business: how a customer finds them today vs. after. */
export const beforeAfter: { before: L; after: L }[] = [
  {
    before: { es: 'Lo buscan en Google Maps y no sale, o sale sin horario ni fotos.', en: 'Customers search Google Maps and find nothing, or no hours and no photos.' },
    after: { es: 'Sale con fotos, horario, teléfono y el botón para escribirle.', en: 'They find photos, hours, phone and a button to message you.' },
  },
  {
    before: { es: 'Le escriben "¿precio?" diez veces al día y usted responde una por una.', en: 'People message "price?" ten times a day and you answer each one.' },
    after: { es: 'Ven los precios antes de escribir. Le llega el pedido o la cita ya armada.', en: 'They see prices first. The order or booking arrives already filled in.' },
  },
  {
    before: { es: 'Depende de que el cliente lo encuentre por Instagram o le pregunte a un vecino.', en: 'You depend on Instagram or word of mouth.' },
    after: { es: 'Tiene un enlace propio para el WhatsApp, Instagram y el QR del mostrador.', en: 'You have your own link for WhatsApp, Instagram and the counter QR.' },
  },
];

export const proof: { big: L; small: L }[] = [
  { big: { es: '48 h', en: '48 h' }, small: { es: 'de la información a la página publicada', en: 'from intake to live page' } },
  { big: { es: '50%', en: '50%' }, small: { es: 'para empezar, el resto cuando la vea funcionando', en: 'upfront, the rest once you see it working' } },
  { big: { es: '0', en: '0' }, small: { es: 'mensualidades obligatorias ni comisiones por pedido', en: 'mandatory monthly fees or per-order commissions' } },
];

export const faq: { q: L; a: L }[] = [
  {
    q: { es: '¿Tengo que saber de computadores?', en: 'Do I need to be technical?' },
    a: { es: 'No. Usted me manda precios, horario y unas fotos por WhatsApp, y yo hago el resto. Los pedidos y citas le llegan al mismo WhatsApp que ya usa.', en: 'No. You send prices, hours and photos on WhatsApp and I do the rest. Orders and bookings arrive on the WhatsApp you already use.' },
  },
  {
    q: { es: '¿Hay que pagar mensualidad?', en: 'Is there a monthly fee?' },
    a: { es: 'No es obligatoria. La página queda publicada con el pago único. Si quiere que yo le cambie precios o menú cada mes, el mantenimiento es de $39.000 al mes y lo puede cancelar cuando quiera.', en: 'Not required. The page stays online with the one-time payment. Optional maintenance for monthly price or menu changes is $39,000/month, cancel anytime.' },
  },
  {
    q: { es: '¿Y si no me gusta como queda?', en: "What if I don't like it?" },
    a: { es: 'Antes de publicar se la muestro en el celular y ajustamos. El segundo 50% solo se paga cuando la vea funcionando, y tiene una ronda de cambios en los 7 días siguientes.', en: 'I show it to you on a phone before publishing and we adjust. The second 50% is only due once you see it working, plus one round of changes within 7 days.' },
  },
  {
    q: { es: '¿Me aseguran más clientes o salir de primero en Google?', en: 'Do you guarantee more customers or the top spot on Google?' },
    a: { es: 'No, y desconfíe de quien se lo prometa. Lo que sí hago es dejar su perfil completo y bien categorizado, que es lo que Google tiene en cuenta, y una página que convierte las visitas en mensajes.', en: "No, and be wary of anyone who does. I leave your profile complete and properly categorised, which is what Google looks at, plus a page that turns visits into messages." },
  },
  {
    q: { es: '¿La página es mía?', en: 'Do I own the page?' },
    a: { es: 'Sí. Si algún día quiere irse con otra persona, le entrego los archivos y el dominio queda a su nombre.', en: 'Yes. If you ever move on, you get the files and the domain is in your name.' },
  },
  {
    q: { es: '¿Cómo pago?', en: 'How do I pay?' },
    a: { es: 'Por Nequi, Bre-B o transferencia Bancolombia. Mitad al empezar y mitad al entregar.', en: 'Nequi, Bre-B or Bancolombia transfer. Half upfront, half on delivery.' },
  },
];
