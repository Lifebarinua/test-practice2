const reverseString = require('../src/reverseString');

test('reverses a string', () => {
  expect(reverseString('hello')).toBe('olleh');
});

test('works with empty string', () => {
  expect(reverseString('')).toBe('');
});
