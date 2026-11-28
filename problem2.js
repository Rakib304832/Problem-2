/**
 * Count even and odd numbers in an array of integers.
 *
 * @param {number[]} numbers - Array containing only integers.
 * @returns {{even: number, odd: number}} Counts of even and odd numbers.
 */
function countEvenOdd(numbers) {
  const counts = { even: 0, odd: 0 };

  for (const number of numbers) {
    if (number % 2 === 0) {
      counts.even += 1;
    } else {
      counts.odd += 1;
    }
  }

  return counts;
}

// Examples
console.log(countEvenOdd([1, 2, 3, 4, 5])); // { even: 2, odd: 3 }
console.log(countEvenOdd([10, 20, 30])); // { even: 3, odd: 0 }

// Edge cases
console.log(countEvenOdd([])); // { even: 0, odd: 0 }
console.log(countEvenOdd([-3, -2, 0, 7])); // { even: 2, odd: 2 }

module.exports = countEvenOdd;
