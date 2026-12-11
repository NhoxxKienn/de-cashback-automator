import assert from 'node:assert/strict';
import test from 'node:test';
import { berlinInstants, calendarEvent, countdownLabel } from '../docs/reminder.mjs';

test('Berlin reset times use the correct offset and reject the spring clock gap', () => {
  assert.equal(berlinInstants('2026-01-15T00:00')[0].toISOString(), '2026-01-14T23:00:00.000Z');
  assert.equal(berlinInstants('2026-07-15T00:00')[0].toISOString(), '2026-07-14T22:00:00.000Z');
  assert.deepEqual(berlinInstants('2026-03-29T02:15'), []);
  assert.deepEqual(berlinInstants('2026-02-30T12:00'), []);
});

test('the two autumn occurrences produce different countdowns and matching calendar instants', () => {
  const [first, second] = berlinInstants('2026-10-25T02:30');
  const now = new Date('2026-10-25T00:29:00Z');
  assert.equal(countdownLabel(first, +now), '0d 00:01:00');
  assert.equal(countdownLabel(second, +now), '0d 01:01:00');
  assert.equal(countdownLabel(first, +first), '');
  for (const [reset, start] of [[first, '003000'], [second, '013000']]) {
    const calendar = calendarEvent({ campaign: 'A; B,\n' + 'ü'.repeat(50),
      url: 'https://example.com/campaign', reset }, now, 'test@local');
    const lines = calendar.split('\r\n');
    assert(lines.includes(`DTSTART:20261025T${start}Z`));
    assert(lines.includes('TRIGGER:-PT5M'));
    assert(lines.every(line => Buffer.byteLength(line) <= 75));
    assert(calendar.replaceAll('\r\n ', '').includes('SUMMARY:Cashback reset: A\\; B\\,\\n' + 'ü'.repeat(50)));
  }
});
