/**
 * Find the second largest unique number in an array.
 *
 * @param {number[]} numbers - Array of integers (positive, negative, or zero).
 * @returns {number|null} The second largest unique number, or null if there are fewer than two unique numbers.
 */
function secondLargestUnique(numbers) {
  const unique = [...new Set(numbers)];

  if (unique.length < 2) {
    return null;
  }

  // Numeric descending sort, so negatives and zero are handled correctly.
  unique.sort((a, b) => b - a);
  return unique[1];
}

// Examples
console.log(secondLargestUnique([10, 5, 20, 5, 15])); // 15
console.log(secondLargestUnique([3, 3, 3])); // null

// Edge cases
console.log(secondLargestUnique([])); // null
console.log(secondLargestUnique([7])); // null
console.log(secondLargestUnique([-5, -1, -10, -1, 0])); // -1
console.log(secondLargestUnique([2, 2, 1, 1])); // 1

module.exports = secondLargestUnique;
