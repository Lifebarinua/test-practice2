function shiftChar(char, shift) {
  const isLetter = /[a-zA-Z]/.test(char);
  if (!isLetter) return char;

  const isUpper = char === char.toUpperCase();
  const base = isUpper ? 'A'.charCodeAt(0) : 'a'.charCodeAt(0);

  const normalized = char.charCodeAt(0) - base;
  const shifted = (normalized + shift) % 26;

  return String.fromCharCode(base + shifted);
}

function caesarCipher(str, shift) {
  return str
    .split('')
    .map(char => shiftChar(char, shift))
    .join('');
}

module.exports = caesarCipher;
