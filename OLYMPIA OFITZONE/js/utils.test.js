'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var data = require('./data.js');
var utils = require('./utils.js');

var LUCKNOW_CENTERS = data.LUCKNOW_CENTERS;
var cycleIndex = utils.cycleIndex;
var filterCenters = utils.filterCenters;
var getZoneCounts = utils.getZoneCounts;
var isValidIndianPhone = utils.isValidIndianPhone;
var validateTrialBooking = utils.validateTrialBooking;

test('LUCKNOW_CENTERS includes all 13 verified Olympia Ofitzone branches', function () {
  assert.equal(LUCKNOW_CENTERS.length, 13);
  var headOffice = LUCKNOW_CENTERS.find(function (c) {
    return c.isHeadOffice;
  });
  assert.ok(headOffice);
  assert.equal(headOffice.id, 'ram-ram-bank');
});

test('filterCenters filters accurately by zone and locality query', function () {
  var all = filterCenters(LUCKNOW_CENTERS, '', 'All');
  assert.equal(all.length, 13);

  var indiraMatches = filterCenters(LUCKNOW_CENTERS, 'Indira Nagar', 'All');
  assert.equal(indiraMatches.length, 5);

  var sector12Match = filterCenters(LUCKNOW_CENTERS, 'Sector 12', 'All');
  assert.equal(sector12Match.length, 1);
  assert.equal(sector12Match[0].id, 'indira-nagar');

  var aliganjZone = filterCenters(LUCKNOW_CENTERS, '', 'Aliganj & Central');
  assert.equal(aliganjZone.length, 2);

  var pincodeMatch = filterCenters(
    LUCKNOW_CENTERS,
    '226016',
    'Indira Nagar & East'
  );
  assert.equal(pincodeMatch.length, 1);
  assert.equal(pincodeMatch[0].id, 'indira-nagar');
});

test('getZoneCounts sums to total centers', function () {
  var counts = getZoneCounts(LUCKNOW_CENTERS);
  var zoneSum =
    counts['Aliganj & Central'] +
    counts['Jankipuram & North'] +
    counts['Indira Nagar & East'] +
    counts['Sitapur Rd & IIM'];
  assert.equal(counts.All, 13);
  assert.equal(zoneSum, 13);
});

test('cycleIndex wraps forwards and backwards safely', function () {
  assert.equal(cycleIndex(0, -1, 5), 4);
  assert.equal(cycleIndex(4, 1, 5), 0);
  assert.equal(cycleIndex(2, 1, 5), 3);
  assert.equal(cycleIndex(0, 1, 0), 0);
});

test('isValidIndianPhone validates 10-digit, +91, and 0-prefixed Indian mobile numbers', function () {
  assert.equal(isValidIndianPhone('9307413571'), true);
  assert.equal(isValidIndianPhone('+91 93074 13571'), true);
  assert.equal(isValidIndianPhone('093074 13571'), true);
  assert.equal(isValidIndianPhone('12345'), false);
  assert.equal(isValidIndianPhone('5123456789'), false);
});

test('validateTrialBooking catches missing/invalid inputs and accepts valid submissions', function () {
  var invalid = validateTrialBooking({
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

  var valid = validateTrialBooking({
    fullName: 'Aarav Verma',
    phone: '+91 93074 13571',
    centerId: 'ram-ram-bank',
    goal: 'Strength & Hypertrophy',
    preferredTime: 'Morning (5:30 AM – 9:30 AM)',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
