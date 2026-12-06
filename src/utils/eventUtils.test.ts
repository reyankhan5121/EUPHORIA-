import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppEnquiryUrl,
  countPortfolioByCategory,
  filterPortfolioByCategory,
  formatOrdinal,
  normalizePhoneDigits,
  stepLightboxIndex,
  validateEnquiryForm,
} from './eventUtils';
import { BASE_PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES } from '../data/euphoriaData';

test('formatOrdinal pads single-digit indices and clamps negative numbers', () => {
  assert.equal(formatOrdinal(1), '01');
  assert.equal(formatOrdinal(9), '09');
  assert.equal(formatOrdinal(12), '12');
  assert.equal(formatOrdinal(-3), '00');
});

test('filterPortfolioByCategory matches All, primary, and secondary categories', () => {
  const all = filterPortfolioByCategory(BASE_PORTFOLIO_ITEMS, 'All');
  assert.equal(all.length, 6);

  const festive = filterPortfolioByCategory(BASE_PORTFOLIO_ITEMS, 'Festive Decorations');
  assert.equal(festive.length, 2);
  assert.deepEqual(
    festive.map((item) => item.id).sort(),
    ['festive-durga', 'festive-ganesh']
  );

  const corporate = filterPortfolioByCategory(BASE_PORTFOLIO_ITEMS, 'Corporate Events');
  assert.equal(corporate.length, 1);
  assert.equal(corporate[0].id, 'entrance-floral');

  const weddings = filterPortfolioByCategory(BASE_PORTFOLIO_ITEMS, 'Weddings');
  assert.equal(weddings.length, 3);
});

test('countPortfolioByCategory produces accurate counts across all categories', () => {
  const counts = countPortfolioByCategory(BASE_PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES);
  assert.equal(counts['All'], 6);
  assert.equal(counts['Birthday Celebrations'], 1);
  assert.equal(counts['Festive Decorations'], 2);
  assert.equal(counts['Theme Decorations'], 2);
});

test('stepLightboxIndex wraps cyclically and handles empty lists', () => {
  assert.equal(stepLightboxIndex(0, 6, 'next'), 1);
  assert.equal(stepLightboxIndex(5, 6, 'next'), 0);
  assert.equal(stepLightboxIndex(0, 6, 'prev'), 5);
  assert.equal(stepLightboxIndex(2, 6, 'prev'), 1);
  assert.equal(stepLightboxIndex(0, 0, 'next'), -1);
});

test('validateEnquiryForm rejects empty or invalid inputs and accepts complete entries', () => {
  const emptyResult = validateEnquiryForm({
    fullName: '',
    phone: '12345',
    eventType: '',
    eventDate: '',
    guestCount: '',
    venue: '',
    message: '',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.eventType);
  assert.ok(emptyResult.errors.eventDate);

  const validResult = validateEnquiryForm({
    fullName: 'Ananya Chatterjee',
    phone: '+91 85099 42334',
    eventType: 'Weddings',
    eventDate: '2026-12-20',
    guestCount: '300 – 500 guests',
    venue: 'Durgapur',
    message: 'Evening reception stage with floral entrance.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('normalizePhoneDigits strips formatting characters', () => {
  assert.equal(normalizePhoneDigits('+91 85099 42334'), '918509942334');
  assert.equal(normalizePhoneDigits('(850) 994-2334'), '8509942334');
});

test('buildWhatsAppEnquiryUrl encodes enquiry payload cleanly', () => {
  const url = buildWhatsAppEnquiryUrl(
    {
      fullName: 'Rohan Sen',
      phone: '+91 98300 11223',
      eventType: 'Corporate Events',
      eventDate: '2027-01-15',
      guestCount: '150 – 300 guests',
      venue: 'City Centre, Durgapur',
      message: 'Annual dinner setup',
    },
    '918509942334'
  );
  assert.ok(url.startsWith('https://wa.me/918509942334?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Name: Rohan Sen'));
  assert.ok(decoded.includes('Event Type: Corporate Events'));
  assert.ok(decoded.includes('Event Date: 2027-01-15'));
  assert.ok(decoded.includes('Venue / Area: City Centre, Durgapur'));
});
