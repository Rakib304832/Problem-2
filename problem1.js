/**
 * Convert a sentence into camelCase.
 *
 * The first word is entirely lowercase. Every later word has its first
 * letter capitalized while the rest of its letters are lowercase.
 * Words are separated by one or more spaces, and the input may contain
 * leading/trailing spaces.
 *
 * @param {string} sentence
 * @returns {string}
 */
function toCamelCase(sentence) {
  return sentence
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0)
    .map((word, index) => {
      const lower = word.toLowerCase();
      return index === 0
        ? lower
        : lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join('');
}

// Examples
console.log(toCamelCase('hello world')); // "helloWorld"
console.log(toCamelCase('java script is fun')); // "javaScriptIsFun"

// Edge cases
console.log(toCamelCase('  Hello   WORLD  ')); // "helloWorld"
console.log(toCamelCase('')); // ""
console.log(toCamelCase('   ')); // ""
console.log(toCamelCase('ONE')); // "one"

module.exports = toCamelCase;
