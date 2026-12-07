import test from 'node:test';
import assert from 'node:assert/strict';
import { LUCKNOW_CENTERS } from '../data/ofitzone';
import {
  cycleIndex,
  filterCenters,
  getZoneCounts,
  isValidIndianPhone,
  validateTrialBooking,
} from './centers';

test('LUCKNOW_CENTERS includes all 13 verified Olympia Ofitzone branches', () => {
  assert.equal(LUCKNOW_CENTERS.length, 13);
  const headOffice = LUCKNOW_CENTERS.find((c) => c.isHeadOffice);
  assert.ok(headOffice);
  assert.equal(headOffice.id, 'ram-ram-bank');
});

test('filterCenters filters accurately by zone and locality query', () => {
  const all = filterCenters(LUCKNOW_CENTERS, '', 'All');
  assert.equal(all.length, 13);

  const indiraMatches = filterCenters(LUCKNOW_CENTERS, 'Indira Nagar', 'All');
  assert.equal(indiraMatches.length, 5); // All 5 centers in the Indira Nagar & East corridor

  const sector12Match = filterCenters(LUCKNOW_CENTERS, 'Sector 12', 'All');
  assert.equal(sector12Match.length, 1);
  assert.equal(sector12Match[0].id, 'indira-nagar');

  const aliganjZone = filterCenters(LUCKNOW_CENTERS, '', 'Aliganj & Central');
  assert.equal(aliganjZone.length, 2);

  const pincodeMatch = filterCenters(LUCKNOW_CENTERS, '226016', 'Indira Nagar & East');
  assert.equal(pincodeMatch.length, 1);
  assert.equal(pincodeMatch[0].id, 'indira-nagar');
});

test('getZoneCounts sums to total centers', () => {
  const counts = getZoneCounts(LUCKNOW_CENTERS);
  const zoneSum =
    counts['Aliganj & Central'] +
    counts['Jankipuram & North'] +
    counts['Indira Nagar & East'] +
    counts['Sitapur Rd & IIM'];
  assert.equal(counts.All, 13);
  assert.equal(zoneSum, 13);
});

test('cycleIndex wraps forwards and backwards safely', () => {
  assert.equal(cycleIndex(0, -1, 5), 4);
  assert.equal(cycleIndex(4, 1, 5), 0);
  assert.equal(cycleIndex(2, 1, 5), 3);
  assert.equal(cycleIndex(0, 1, 0), 0);
});

test('isValidIndianPhone validates 10-digit, +91, and 0-prefixed Indian mobile numbers', () => {
  assert.equal(isValidIndianPhone('9307413571'), true);
  assert.equal(isValidIndianPhone('+91 93074 13571'), true);
  assert.equal(isValidIndianPhone('093074 13571'), true);
  assert.equal(isValidIndianPhone('12345'), false);
  assert.equal(isValidIndianPhone('5123456789'), false);
});

test('validateTrialBooking catches missing/invalid inputs and accepts valid submissions', () => {
  const invalid = validateTrialBooking({
    fullName: '',
    phone: '999',
    centerId: '',
    goal: '',
    preferredTime: 'Morning',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.centerId);
  assert.ok(invalid.errors.goal);

  const valid = validateTrialBooking({
    fullName: 'Aarav Verma',
    phone: '+91 93074 13571',
    centerId: 'ram-ram-bank',
    goal: 'Build lean muscle',
    preferredTime: 'Morning (6:00 AM – 10:00 AM)',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
