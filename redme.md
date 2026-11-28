# Problem: Convert a Sentence to camelCase

## Question

Given a sentence where words are separated by spaces, convert it into camelCase format. The first word of the resulting string should start with a lowercase letter, and all subsequent words should start with an uppercase letter. All other letters should be lowercase, and there should be no spaces.

## Examples

### Example 1

**Input:** `sentence = "hello world"`

**Output:** `"helloWorld"`

### Example 2

**Input:** `sentence = "java script is fun"`

**Output:** `"javaScriptIsFun"`

## Constraints

- The input `sentence` will be a string.
- Words will be separated by one or more spaces.
- The input may contain leading or trailing spaces.

## Topics

- string
- manipulation
- easy

## Hints

1. Consider how to split the string into individual words.
2. Think about how to handle the first word differently from subsequent words.
3. Look into string methods like `toLowerCase()`, `toUpperCase()`, `charAt()`, `slice()`, `trim()`, and `split()`.

## Solution

See [`problem1.js`](./problem1.js) for the implementation.

### Approach

1. `trim()` removes leading and trailing spaces.
2. `split(/\s+/)` splits on one or more whitespace characters, so extra spaces between words do not create empty words.
3. Lowercase every word with `toLowerCase()`.
4. For the first word, keep it as-is; for every later word, uppercase its first character (`charAt(0).toUpperCase()`) and append the rest (`slice(1)`).
5. `join('')` concatenates the words without spaces.

### Complexity

- **Time:** O(n), where n is the length of the sentence.
- **Space:** O(n) for the array of words and the resulting string.

---

# Problem: Count Even and Odd Numbers

## Question

Given an array of integers, return an object containing the count of even and odd numbers.

## Examples

### Example 1

**Input:** `numbers = [1,2,3,4,5]`

**Output:** `{"even":2,"odd":3}`

### Example 2

**Input:** `numbers = [10,20,30]`

**Output:** `{"even":3,"odd":0}`

## Constraints

- The input array `numbers` will contain only integers.
- The length of the `numbers` array will be between 0 and 1000.

## Topics

- array
- counting
- easy

## Solution

See [`problem2.js`](./problem2.js) for the implementation.

### Approach

1. Create a `counts` object with `even` and `odd` initialized to `0`.
2. Loop through each number in the array.
3. If `number % 2 === 0`, increment `even`; otherwise increment `odd`.
4. Return the `counts` object. An empty array naturally returns `{ even: 0, odd: 0 }`.

### Complexity

- **Time:** O(n), where n is the length of the array.
- **Space:** O(1), since only a fixed-size result object is used.

---

# Problem: Find First Unique Character

## Question

Given a string, find the first character that appears only once in the string. If no such character exists, return -1.

## Examples

### Example 1

**Input:** `s = "aabbcdeff"`

**Output:** `"c"`

### Example 2

**Input:** `s = "aabb"`

**Output:** `-1`

## Constraints

- The input string `s` will consist of lowercase English letters.
- `s` length will be between 0 and 1000.

## Topics

- String
- Hash Map
- Frequency Counter

## Hints

1. Consider using a frequency map (like a JavaScript object or `Map`) to store character counts.
2. You might need to iterate through the string twice: once to count frequencies, and once to find the first character with a count of 1.

## Solution

See [`problem3.js`](./problem3.js) for the implementation.

### Approach

1. Build a frequency `Map` with a single pass over the string, incrementing the count for each character.
2. Make a second pass over the string in its original order and return the first character whose count is `1`.
3. If the loop finishes without finding a unique character (or the string is empty), return `-1`.

### Complexity

- **Time:** O(n), where n is the length of the string (two linear passes).
- **Space:** O(k), where k is the number of distinct characters in the string (at most 26 for lowercase English letters).

---

# Problem: Find Second Largest Unique Number

## Question

Given an array of numbers, return the second largest unique number. If there are fewer than two unique numbers in the array, return null.

## Examples

### Example 1

**Input:** `numbers = [10,5,20,5,15]`

**Output:** `15`

### Example 2

**Input:** `numbers = [3,3,3]`

**Output:** `null`

## Constraints

- The input `numbers` will be an array of integers.
- The array can contain positive, negative, or zero values.
- The array length will be between 0 and 1000.

## Topics

- array
- sorting
- set
- medium

## Hints

1. How can you efficiently get only the unique numbers from the array?
2. Once you have the unique numbers, what's the best way to find the largest and second largest?
3. Consider edge cases: what if the array is empty, or only has one unique number?

## Solution

See [`problem4.js`](./problem4.js) for the implementation.

### Approach

1. Use `new Set(numbers)` to discard duplicates, then spread it into an array of unique values.
2. If fewer than two unique values remain, return `null`.
3. Sort the unique values numerically in descending order with `(a, b) => b - a` (a plain `.sort()` would sort as strings and break for negative or multi-digit numbers).
4. Return the element at index `1`, which is the second largest unique number.

### Complexity

- **Time:** O(n + k log k), where n is the array length and k is the number of unique values (due to sorting).
- **Space:** O(k) for the set and the array of unique values.
