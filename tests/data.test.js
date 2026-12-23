import test from 'node:test';
import assert from 'node:assert/strict';
import { accommodations, AMENITIES, PROPERTY_TYPES } from '../src/data/accommodations.js';

test('sample options contain required story values', () => {
  assert.ok(AMENITIES.includes('Free Wi-Fi'));
  assert.ok(AMENITIES.includes('Breakfast Included'));
  assert.ok(PROPERTY_TYPES.includes('Hotel'));
  assert.ok(PROPERTY_TYPES.includes('Villa'));
});

test('all accommodation records contain filtering fields', () => {
  assert.ok(accommodations.length > 0);
  for (const item of accommodations) {
    assert.ok(item.id);
    assert.ok(item.name);
    assert.ok(PROPERTY_TYPES.includes(item.propertyType));
    assert.ok(Array.isArray(item.amenities));
  }
});
