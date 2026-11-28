/**
 * Return the longest word in a sentence.
 *
 * A word is a sequence of letters (a-z, A-Z) and/or digits (0-9).
 * Punctuation and spaces are ignored. If several words share the maximum
 * length, the first one encountered is returned.
 *
 * @param {string} sentence
 * @returns {string} The longest word, or "" if the sentence has no words.
 */
function findLongestWord(sentence) {
  const words = sentence.match(/[a-zA-Z0-9]+/g);

  if (!words) {
    return '';
  }

  let longest = words[0];

  // Strict ">" keeps the earlier word on a tie.
  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }

  return longest;
}

// Examples
console.log(findLongestWord('The quick brown fox jumped over the lazy dog')); // "jumped"
console.log(findLongestWord('Hello world, how are you today?')); // "Hello"

// Edge cases
console.log(findLongestWord('')); // ""
console.log(findLongestWord('!!! --- ???')); // ""
console.log(findLongestWord('abc 12345 def')); // "12345"

module.exports = findLongestWord;
