import { test } from 'node:test';
import assert from 'node:assert/strict';
import { holidays, isHoliday, message, readReply, schedule } from '../src/lib/cobros.ts';

test('Colombian holidays for 2026 and 2027', () => {
  assert.equal(holidays(2026).size, 18);
  for (const d of ['2026-04-02', '2026-04-03', '2026-06-08', '2026-11-16', '2026-12-25', '2027-01-11', '2027-03-26']) assert.ok(isHoliday(d), d);
  assert.ok(!isHoliday('2026-12-24'));
});

test('a reminder that lands on a holiday or Sunday moves to the next open day', () => {
  const s = schedule('2026-12-25'); // Friday, holiday
  assert.deepEqual(s.map((x) => x.date), ['2026-12-22', '2026-12-26', '2026-12-28', '2027-01-04', '2027-01-14', '2027-01-25']);
  assert.equal(s[1]!.shift, 'festivo');
  assert.equal(s[1]!.hour, 8); // Saturdays open at 8
  assert.equal(s[0]!.hour, 9);
  for (const x of schedule('2027-03-25')) assert.ok(!isHoliday(x.date) && new Date(x.date).getUTCDay() !== 0, x.date);
});

test('the wording follows the day it is sent, not the day it was planned', () => {
  assert.match(message('2026-12-25', '2026-12-26', 1), /Tienes pendiente/);
  assert.match(message('2026-12-22', '2026-12-22', 1), /Hoy vence/);
  assert.match(message('2026-12-25', '2026-12-22', 1), /pronto vence/);
});

test('reads replies the way customers write them', () => {
  const t = '2026-12-22'; // Tuesday
  assert.deepEqual(readReply('Ya le consigné ayer', t), { intent: 'reported_paid' });
  assert.deepEqual(readReply('PAGADO', t), { intent: 'reported_paid' });
  assert.deepEqual(readReply('Le pago el viernes', t), { intent: 'promise', date: '2026-12-25' });
  assert.deepEqual(readReply('mañana le transfiero', t), { intent: 'promise', date: '2026-12-23' });
  assert.deepEqual(readReply('El 20 le transfiero', t), { intent: 'promise', date: '2027-01-20' });
  assert.deepEqual(readReply('30/12', t), { intent: 'promise', date: '2026-12-30' });
  assert.deepEqual(readReply('NO', t), { intent: 'opt_out' });
  assert.deepEqual(readReply('todavía no he pagado', t), { intent: 'other' });
  assert.deepEqual(readReply('¿me manda la factura?', t), { intent: 'other' });
});
