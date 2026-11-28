Problem: Convert a Sentence to camelCase
Question
Given a sentence where words are separated by spaces, convert it into camelCase format. The first word of the resulting string should start with a lowercase letter, and all subsequent words should start with an uppercase letter. All other letters should be lowercase, and there should be no spaces.

Examples
Example 1
Input: sentence = "hello world"

Output: "helloWorld"

Example 2
Input: sentence = "java script is fun"

Output: "javaScriptIsFun"

Constraints
The input sentence will be a string.
Words will be separated by one or more spaces.
The input may contain leading or trailing spaces.
Topics
string
manipulation
easy
Hints
Consider how to split the string into individual words.
Think about how to handle the first word differently from subsequent words.
Look into string methods like toLowerCase(), toUpperCase(), charAt(), slice(), trim(), and split().
Solution
See problem1.js for the implementation.

Approach
trim() removes leading and trailing spaces.
split(/\s+/) splits on one or more whitespace characters, so extra spaces between words do not create empty words.
Lowercase every word with toLowerCase().
For the first word, keep it as-is; for every later word, uppercase its first character (charAt(0).toUpperCase()) and append the rest (slice(1)).
join('') concatenates the words without spaces.
Complexity
Time: O(n), where n is the length of the sentence.
Space: O(n) for the array of words and the resulting string.
Problem: Count Even and Odd Numbers
Question
Given an array of integers, return an object containing the count of even and odd numbers.

Examples
Example 1
Input: numbers = [1,2,3,4,5]

Output: {"even":2,"odd":3}

Example 2
Input: numbers = [10,20,30]

Output: {"even":3,"odd":0}

Constraints
The input array numbers will contain only integers.
The length of the numbers array will be between 0 and 1000.
Topics
array
counting
easy
Solution
See problem2.js for the implementation.

Approach
Create a counts object with even and odd initialized to 0.
Loop through each number in the array.
If number % 2 === 0, increment even; otherwise increment odd.
Return the counts object. An empty array naturally returns { even: 0, odd: 0 }.
Complexity
Time: O(n), where n is the length of the array.
Space: O(1), since only a fixed-size result object is used.
Problem: Find First Unique Character
Question
Given a string, find the first character that appears only once in the string. If no such character exists, return -1.

Examples
Example 1
Input: s = "aabbcdeff"

Output: "c"

Example 2
Input: s = "aabb"

Output: -1

Constraints
The input string s will consist of lowercase English letters.
s length will be between 0 and 1000.
Topics
String
Hash Map
Frequency Counter
Hints
Consider using a frequency map (like a JavaScript object or Map) to store character counts.
You might need to iterate through the string twice: once to count frequencies, and once to find the first character with a count of 1.
Solution
See problem3.js for the implementation.

Approach
Build a frequency Map with a single pass over the string, incrementing the count for each character.
Make a second pass over the string in its original order and return the first character whose count is 1.
If the loop finishes without finding a unique character (or the string is empty), return -1.
Complexity
Time: O(n), where n is the length of the string (two linear passes).
Space: O(k), where k is the number of distinct characters in the string (at most 26 for lowercase English letters).
Problem: Find Second Largest Unique Number
Question
Given an array of numbers, return the second largest unique number. If there are fewer than two unique numbers in the array, return null.

Examples
Example 1
Input: numbers = [10,5,20,5,15]

Output: 15

Example 2
Input: numbers = [3,3,3]

Output: null

Constraints
The input numbers will be an array of integers.
The array can contain positive, negative, or zero values.
The array length will be between 0 and 1000.
Topics
array
sorting
set
medium
Hints
How can you efficiently get only the unique numbers from the array?
Once you have the unique numbers, what's the best way to find the largest and second largest?
Consider edge cases: what if the array is empty, or only has one unique number?
Solution
See problem4.js for the implementation.

Approach
Use new Set(numbers) to discard duplicates, then spread it into an array of unique values.
If fewer than two unique values remain, return null.
Sort the unique values numerically in descending order with (a, b) => b - a (a plain .sort() would sort as strings and break for negative or multi-digit numbers).
Return the element at index 1, which is the second largest unique number.
Complexity
Time: O(n + k log k), where n is the array length and k is the number of unique values (due to sorting).
Space: O(k) for the set and the array of unique values.
Problem: Find Longest Word
Question
Write a function findLongestWord that takes a string (a sentence) and returns the longest word in it.

A word is defined as a sequence of one or more letters (a-z, A-Z) or numbers (0-9). Punctuation and spaces should not be considered part of a word.

If there are multiple words with the same maximum length, return the first one encountered in the sentence.

Examples
Example 1
Input: sentence = "The quick brown fox jumped over the lazy dog"

Output: "jumped"

Example 2
Input: sentence = "Hello world, how are you today?"

Output: "Hello"

Constraints
The input sentence will be a string.
The length of the string will not exceed 10,000 characters.
Topics
string
array
regex
loops
Hints
Consider how to extract 'words' from the sentence, ignoring punctuation and spaces. Regular expressions can be very helpful here.
Remember to handle edge cases like an empty string or a string with no valid words.
Pay close attention to the tie-breaking rule: if multiple words have the same length, return the first one encountered.
Solution
See problem5.js for the implementation.

Approach
Use sentence.match(/[a-zA-Z0-9]+/g) to extract only sequences of letters and digits, ignoring punctuation and whitespace.
If match returns null (empty string or no valid words), return an empty string.
Track the longest word while iterating through the matches; update only when word.length > longest.length so ties keep the first word.
Complexity
Time: O(n), where n is the length of the sentence.
Space: O(n) for the array of matched words.
