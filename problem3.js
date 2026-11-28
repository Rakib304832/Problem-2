/**
 * Find the first character that appears only once in a string.
 *
 * @param {string} s - String of lowercase English letters.
 * @returns {string|number} The first unique character, or -1 if none exists.
 */
function firstUniqueCharacter(s) {
  const frequencies = new Map();

  // First pass: count how often each character appears.
  for (const char of s) {
    frequencies.set(char, (frequencies.get(char) || 0) + 1);
  }

  // Second pass: return the first character whose count is exactly one.
  for (const char of s) {
    if (frequencies.get(char) === 1) {
      return char;
    }
  }

  return -1;
}

// Examples
console.log(firstUniqueCharacter('aabbcdeff')); // "c"
console.log(firstUniqueCharacter('aabb')); // -1

// Edge cases
console.log(firstUniqueCharacter('')); // -1
console.log(firstUniqueCharacter('z')); // "z"
console.log(firstUniqueCharacter('abcabc')); // -1

module.exports = firstUniqueCharacter;
