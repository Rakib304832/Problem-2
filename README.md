<div align="center">

# 🧠 JavaScript Problem Set

### Small problems. Clean solutions. Zero dependencies.

![JavaScript](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Problems](https://img.shields.io/badge/Problems-5-2EA44F?style=for-the-badge)
![Difficulty](https://img.shields.io/badge/Level-Easy%20%26%20Medium-FFA500?style=for-the-badge)
![Runtime](https://img.shields.io/badge/Runtime-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)

</div>

---

## 📑 Table of Contents

| # | Problem | Difficulty | Topics | Solution |
|:-:|---|:---:|---|---|
| 1 | [Convert a Sentence to camelCase](#1--convert-a-sentence-to-camelcase) | 🟢 Easy | String, Manipulation | [`problem1.js`](./problem1.js) |
| 2 | [Count Even and Odd Numbers](#2--count-even-and-odd-numbers) | 🟢 Easy | Array, Counting | [`problem2.js`](./problem2.js) |
| 3 | [Find First Unique Character](#3--find-first-unique-character) | 🟢 Easy | String, Hash Map | [`problem3.js`](./problem3.js) |
| 4 | [Find Second Largest Unique Number](#4--find-second-largest-unique-number) | 🟡 Medium | Array, Sorting, Set | [`problem4.js`](./problem4.js) |
| 5 | [Find Longest Word](#5--find-longest-word) | 🟡 Medium | String, Regex, Loops | [`problem5.js`](./problem5.js) |

---

## 🚀 How to Run

Every solution file can be executed directly with Node.js — it logs the examples and a few edge cases.

```bash
node problem1.js
node problem2.js
node problem3.js
node problem4.js
node problem5.js
```

---

## 1 · Convert a Sentence to camelCase

> 🟢 **Easy** · `string` · `manipulation`

### ❓ Question

Given a sentence where words are separated by spaces, convert it into camelCase format. The first word of the resulting string should start with a lowercase letter, and all subsequent words should start with an uppercase letter. All other letters should be lowercase, and there should be no spaces.

### 📥 Examples

| Input | Output |
|---|---|
| `sentence = "hello world"` | `"helloWorld"` |
| `sentence = "java script is fun"` | `"javaScriptIsFun"` |

### 📏 Constraints

- The input `sentence` will be a string.
- Words will be separated by one or more spaces.
- The input may contain leading or trailing spaces.

<details>
<summary>💡 Hints (click to expand)</summary>

1. Consider how to split the string into individual words.
2. Think about how to handle the first word differently from subsequent words.
3. Look into string methods like `toLowerCase()`, `toUpperCase()`, `charAt()`, `slice()`, `trim()`, and `split()`.

</details>

### 🛠️ Solution

👉 [`problem1.js`](./problem1.js)

**Approach**

1. `trim()` removes leading and trailing spaces.
2. `split(/\s+/)` splits on one or more whitespace characters, so extra spaces between words do not create empty words.
3. Lowercase every word with `toLowerCase()`.
4. For the first word, keep it as-is; for every later word, uppercase its first character (`charAt(0).toUpperCase()`) and append the rest (`slice(1)`).
5. `join('')` concatenates the words without spaces.

**Complexity**

| Time | Space |
|:---:|:---:|
| O(n) | O(n) |

*n = length of the sentence.*

---

## 2 · Count Even and Odd Numbers

> 🟢 **Easy** · `array` · `counting`

### ❓ Question

Given an array of integers, return an object containing the count of even and odd numbers.

### 📥 Examples

| Input | Output |
|---|---|
| `numbers = [1,2,3,4,5]` | `{"even":2,"odd":3}` |
| `numbers = [10,20,30]` | `{"even":3,"odd":0}` |

### 📏 Constraints

- The input array `numbers` will contain only integers.
- The length of the `numbers` array will be between 0 and 1000.

### 🛠️ Solution

👉 [`problem2.js`](./problem2.js)

**Approach**

1. Create a `counts` object with `even` and `odd` initialized to `0`.
2. Loop through each number in the array.
3. If `number % 2 === 0`, increment `even`; otherwise increment `odd`.
4. Return the `counts` object. An empty array naturally returns `{ even: 0, odd: 0 }`.

**Complexity**

| Time | Space |
|:---:|:---:|
| O(n) | O(1) |

*n = length of the array. Only a fixed-size result object is used.*

---

## 3 · Find First Unique Character

> 🟢 **Easy** · `string` · `hash map` · `frequency counter`

### ❓ Question

Given a string, find the first character that appears only once in the string. If no such character exists, return `-1`.

### 📥 Examples

| Input | Output |
|---|---|
| `s = "aabbcdeff"` | `"c"` |
| `s = "aabb"` | `-1` |

### 📏 Constraints

- The input string `s` will consist of lowercase English letters.
- `s` length will be between 0 and 1000.

<details>
<summary>💡 Hints (click to expand)</summary>

1. Consider using a frequency map (like a JavaScript object or `Map`) to store character counts.
2. You might need to iterate through the string twice: once to count frequencies, and once to find the first character with a count of 1.

</details>

### 🛠️ Solution

👉 [`problem3.js`](./problem3.js)

**Approach**

1. Build a frequency `Map` with a single pass over the string, incrementing the count for each character.
2. Make a second pass over the string in its original order and return the first character whose count is `1`.
3. If the loop finishes without finding a unique character (or the string is empty), return `-1`.

**Complexity**

| Time | Space |
|:---:|:---:|
| O(n) | O(k) |

*n = length of the string; k = distinct characters (at most 26 for lowercase English letters).*

---

## 4 · Find Second Largest Unique Number

> 🟡 **Medium** · `array` · `sorting` · `set`

### ❓ Question

Given an array of numbers, return the second largest unique number. If there are fewer than two unique numbers in the array, return `null`.

### 📥 Examples

| Input | Output |
|---|---|
| `numbers = [10,5,20,5,15]` | `15` |
| `numbers = [3,3,3]` | `null` |

### 📏 Constraints

- The input `numbers` will be an array of integers.
- The array can contain positive, negative, or zero values.
- The array length will be between 0 and 1000.

<details>
<summary>💡 Hints (click to expand)</summary>

1. How can you efficiently get only the unique numbers from the array?
2. Once you have the unique numbers, what's the best way to find the largest and second largest?
3. Consider edge cases: what if the array is empty, or only has one unique number?

</details>

### 🛠️ Solution

👉 [`problem4.js`](./problem4.js)

**Approach**

1. Use `new Set(numbers)` to discard duplicates, then spread it into an array of unique values.
2. If fewer than two unique values remain, return `null`.
3. Sort the unique values numerically in descending order with `(a, b) => b - a` (a plain `.sort()` would sort as strings and break for negative or multi-digit numbers).
4. Return the element at index `1`, which is the second largest unique number.

**Complexity**

| Time | Space |
|:---:|:---:|
| O(n + k log k) | O(k) |

*n = array length; k = number of unique values (sorting dominates).*

---

## 5 · Find Longest Word

> 🟡 **Medium** · `string` · `regex` · `loops`

### ❓ Question

Write a function `findLongestWord` that takes a string (a sentence) and returns the longest word in it.

A word is defined as a sequence of one or more letters (`a-z`, `A-Z`) or numbers (`0-9`). Punctuation and spaces should not be considered part of a word.

If there are multiple words with the same maximum length, return the first one encountered in the sentence.

### 📥 Examples

| Input | Output |
|---|---|
| `sentence = "The quick brown fox jumped over the lazy dog"` | `"jumped"` |
| `sentence = "Hello world, how are you today?"` | `"Hello"` |

### 📏 Constraints

- The input `sentence` will be a string.
- The length of the string will not exceed 10,000 characters.

<details>
<summary>💡 Hints (click to expand)</summary>

1. Consider how to extract 'words' from the sentence, ignoring punctuation and spaces. Regular expressions can be very helpful here.
2. Remember to handle edge cases like an empty string or a string with no valid words.
3. Pay close attention to the tie-breaking rule: if multiple words have the same length, return the *first one encountered*.

</details>

### 🛠️ Solution

👉 [`problem5.js`](./problem5.js)

**Approach**

1. Use `sentence.match(/[a-zA-Z0-9]+/g)` to extract only sequences of letters and digits, ignoring punctuation and whitespace.
2. If `match` returns `null` (empty string or no valid words), return an empty string.
3. Track the longest word while iterating through the matches; update only when `word.length > longest.length` so ties keep the first word.

**Complexity**

| Time | Space |
|:---:|:---:|
| O(n) | O(n) |

*n = length of the sentence; space is for the array of matched words.*

---

<div align="center">

**⭐ If this repo helped you, give it a star!**

Built with plain JavaScript — no frameworks, no dependencies.

</div>
