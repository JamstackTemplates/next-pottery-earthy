import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, parseOpeningHours, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Closed · opens Wednesday at 09:00');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Closed · opens Wednesday at 09:00');
});
test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Closed · opens Tuesday at 09:00');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Closed · see opening hours');
});
test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Open now · until 17:00');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Open now · until 17:00');
});
test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

test('parseOpeningHours: ranges, single days, blank schedule and DST in America/Denver', () => {
  assert.deepEqual(parseOpeningHours(''), []);
  const parsed = parseOpeningHours('Tu-Th 10:00–21:00; Fr 10:00–21:30; Sa 09:00–18:00; Su 12:00–17:00');
  const studio = (date: string) => openingLabel(parsed, 'America/Denver', new Date(date));
  // Friday 2027-01-15, MST (UTC-7)
  assert.equal(studio('2027-01-16T04:29:00Z'), 'Open now · until 21:30');
  assert.equal(studio('2027-01-16T04:30:00Z'), 'Closed · opens Saturday at 09:00');
  // Saturday 2027-01-16
  assert.equal(studio('2027-01-16T15:59:00Z'), 'Closed · opens today at 09:00');
  assert.equal(studio('2027-01-16T16:00:00Z'), 'Open now · until 18:00');
  // Monday is closed all day
  assert.equal(studio('2027-01-18T19:00:00Z'), 'Closed · opens Tuesday at 10:00');
  // DST starts Sunday 2027-03-14: noon MDT is 18:00Z
  assert.equal(studio('2027-03-14T17:59:00Z'), 'Closed · opens today at 12:00');
  assert.equal(studio('2027-03-14T18:00:00Z'), 'Open now · until 17:00');
  // DST ends Sunday 2027-11-07: noon MST is 19:00Z
  assert.equal(studio('2027-11-07T18:59:00Z'), 'Closed · opens today at 12:00');
  assert.equal(studio('2027-11-07T19:00:00Z'), 'Open now · until 17:00');
  assert.throws(() => validateHours(parsed.map(x => x.day === 'Friday' ? { ...x, closes: '01:00' } : x)), /Friday/);
});
