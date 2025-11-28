const capitalize = require('../src/capitalize');

test('capitalizes first character', () => {
  expect(capitalize('hello')).toBe('Hello');
});

test('works with already capitalized words', () => {
  expect(capitalize('Hello')).toBe('Hello');
});

test('works with empty string', () => {
  expect(capitalize('')).toBe('');
});
