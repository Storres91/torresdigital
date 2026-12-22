/**
 * Reminder rules from the Cartera por WhatsApp prototype (apps/cartera-whatsapp/src/domain), ported so /cobros/ can run
 * them in the browser: Colombian holidays, contact hours under Ley 2300 de 2023, and what a customer's reply means.
 * Dates are plain 'YYYY-MM-DD' strings handled in UTC, so the visitor's time zone never shifts a day.
 */

const DAY = 86_400_000;
const toDate = (s: string): Date => new Date(s + 'T00:00:00Z');
export const ymd = (d: Date): string => d.toISOString().slice(0, 10);
export const addDays = (s: string, n: number): string => ymd(new Date(toDate(s).getTime() + n * DAY));

/** Today in Bogotá (UTC-5 all year). */
export const todayBogota = (now = new Date()): string => ymd(new Date(now.getTime() - 5 * 3_600_000));

/** Anonymous Gregorian algorithm. */
function easter(y: number): string {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return ymd(new Date(Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1)));
}

/** Ley 51 de 1983: some holidays stay on their date, others move to the next Monday. */
export function holidays(year: number): Set<string> {
  const on = (m: number, d: number): string => ymd(new Date(Date.UTC(year, m - 1, d)));
  const monday = (s: string): string => addDays(s, (8 - toDate(s).getUTCDay()) % 7);
  const e = easter(year);
  return new Set([
    on(1, 1), on(5, 1), on(7, 20), on(8, 7), on(12, 8), on(12, 25),
    ...[on(1, 6), on(3, 19), on(6, 29), on(8, 15), on(10, 12), on(11, 1), on(11, 11)].map(monday),
    addDays(e, -3), addDays(e, -2), addDays(e, 43), addDays(e, 64), addDays(e, 71),
  ]);
}
export const isHoliday = (s: string): boolean => holidays(Number(s.slice(0, 4))).has(s);

export type Shift = 'domingo' | 'festivo' | null;
export interface Send { offset: number; wanted: string; date: string; hour: number; shift: Shift }

/** Days around the due date when a reminder goes out. */
export const OFFSETS = [-3, 0, 3, 10, 20, 30];

/** When each reminder would really go out: 9 a. m., moved forward if it lands on a Sunday or a holiday. */
export function schedule(due: string): Send[] {
  return OFFSETS.map((offset) => {
    const wanted = addDays(due, offset);
    const shift: Shift = isHoliday(wanted) ? 'festivo' : toDate(wanted).getUTCDay() === 0 ? 'domingo' : null;
    let date = wanted;
    while (isHoliday(date) || toDate(date).getUTCDay() === 0) date = addDays(date, 1);
    // A moved reminder goes out as soon as the day opens: 7 a. m., or 8 on Saturdays.
    const opens = toDate(date).getUTCDay() === 6 ? 8 : 7;
    return { offset, wanted, date, hour: shift ? opens : 9, shift };
  });
}

export const formatCOP = (n: number): string => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const formatDate = (s: string): string => s.split('-').reverse().join('/');

/** Same wording as the prototype's WhatsApp templates. */
export function message(due: string, sent: string, amount: number): string {
  const inv = `FV-2041 por ${formatCOP(amount)} (vence ${formatDate(due)})`;
  const pay = `Total: ${formatCOP(amount)}. Puedes pagar con llave Bre-B @andinas.`;
  const hi = 'Hola Ferretería El Tornillo, te saludamos de Distribuciones Andinas.';
  if (sent < due) return `${hi} Te recordamos que pronto vence: ${inv}. ${pay} Si ya pagaste, responde PAGADO. Para no recibir estos mensajes responde NO.`;
  const tail = 'Si ya pagaste, responde PAGADO. Si necesitas otra fecha, responde con el día en que puedes pagar.';
  if (sent === due) return `${hi} Hoy vence: ${inv}. ${pay} ${tail}`;
  return `${hi} Tienes pendiente: ${inv}. ${pay} ${tail}`;
}

export type Reply = { intent: 'opt_out' } | { intent: 'reported_paid' } | { intent: 'promise'; date: string } | { intent: 'other' };
const WEEK: Record<string, number> = { domingo: 0, lunes: 1, martes: 2, miercoles: 3, jueves: 4, viernes: 5, sabado: 6 };

/** Reads a customer's answer: "ya pagué", "le pago el viernes", "el 20", "NO". */
export function readReply(text: string, today: string): Reply {
  const t = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  if (/^(no|stop|baja|parar|cancelar)\b[.!]*$/.test(t) || /no (me )?(vuelvan a )?(escriban|envien|manden|contacten|molesten|llamen)|no autorizo|no (quiero|deseo) (recibir|mas)|dejen de (escribir|enviar|mandar|molestar)|no mas mensajes|^(no gracias|desuscribir|darme de baja)\b/.test(t)) return { intent: 'opt_out' };
  const negated = /\b(no|aun no|todavia no) (he |le |te )?(he )?(pague|pagado|consignado|transferido)\b/.test(t);
  if (!negated && (/\b(ya )?(le |te |les )?(pague|consigne|transferi|pagamos|consignamos|transferimos|cancele)\b/.test(t) || /\b(pagado|pagada|consignado|transferido|pago hecho|ya quedo pago)\b/.test(t))) return { intent: 'reported_paid' };
  const date = promised(t, today);
  return date ? { intent: 'promise', date } : { intent: 'other' };
}

function promised(t: string, today: string): string | null {
  const dow = toDate(today).getUTCDay();
  if (/\bpasado manana\b/.test(t)) return addDays(today, 2);
  if (/\bmanana\b/.test(t)) return addDays(today, 1);
  if (/\bhoy\b/.test(t)) return today;
  if (/\b(la )?(otra|proxima) semana\b/.test(t)) return addDays(today, (8 - dow) % 7 || 7);
  for (const [name, n] of Object.entries(WEEK)) if (new RegExp(`\\b${name}\\b`).test(t)) return addDays(today, (n - dow + 7) % 7 || 7);
  const slash = t.match(/\b(\d{1,2})[/-](\d{1,2})\b/);
  if (slash) return next(today, Number(slash[2]), Number(slash[1]));
  const day = Number(t.match(/\bel (\d{1,2})\b/)?.[1]);
  if (day >= 1 && day <= 31) return next(today, Number(today.slice(5, 7)) + (day < Number(today.slice(8)) ? 1 : 0), day);
  return null;
}

function next(today: string, month: number, day: number): string | null {
  let y = Number(today.slice(0, 4));
  if (month > 12) { month -= 12; y += 1; }
  const d = new Date(Date.UTC(y, month - 1, day));
  if (d.getUTCMonth() !== month - 1) return null;
  return ymd(d) < today ? ymd(new Date(Date.UTC(y + 1, month - 1, day))) : ymd(d);
}

/** What the system answers, or null when it leaves the message for a person. */
export function answer(r: Reply): string | null {
  if (r.intent === 'promise') return `Perfecto, quedó anotado para el ${formatDate(r.date)}. ¡Gracias!`;
  if (r.intent === 'reported_paid') return 'Gracias. Le avisamos al negocio para que confirme tu pago.';
  if (r.intent === 'opt_out') return 'Listo, no te enviaremos más recordatorios por este medio.';
  return null;
}
