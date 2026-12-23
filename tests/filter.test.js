import test from 'node:test';
import assert from 'node:assert/strict';
import { filterAccommodations } from '../src/domain/filter.js';

const data = [
  { id: '1', name: 'A', propertyType: 'Hotel', amenities: ['Free Wi-Fi', 'Breakfast Included'] },
  { id: '2', name: 'B', propertyType: 'Villa', amenities: ['Free Wi-Fi'] },
  { id: '3', name: 'C', propertyType: 'Villa', amenities: ['Breakfast Included'] }
];

test('no selections returns every accommodation', () => {
  assert.equal(filterAccommodations(data, [], []).length, 3);
});

test('multiple amenities use AND semantics', () => {
  const matches = filterAccommodations(data, ['Free Wi-Fi', 'Breakfast Included'], []);
  assert.deepEqual(matches.map((item) => item.id), ['1']);
});

test('multiple property types use OR semantics', () => {
  const matches = filterAccommodations(data, [], ['Hotel', 'Villa']);
  assert.equal(matches.length, 3);
});

test('amenity and property type groups combine with AND', () => {
  const matches = filterAccommodations(data, ['Breakfast Included'], ['Villa']);
  assert.deepEqual(matches.map((item) => item.id), ['3']);
});

test('unknown selections do not match the synthetic catalogue', () => {
  assert.equal(filterAccommodations(data, ['Unknown'], []).length, 0);
  assert.equal(filterAccommodations(data, [], ['Unknown']).length, 0);
});
