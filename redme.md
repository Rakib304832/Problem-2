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
