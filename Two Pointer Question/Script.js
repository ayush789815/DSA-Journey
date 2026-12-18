// Q1 Reverse an Array

// Given an array of integers, reverse the array in place using two pointers.

// Constraints:
// - Don't use reverse().
// - Don't create another array.
// - Use O(n) time complexity.
// - Use O(1) extra space.

function reverseArray(arr) {
    let left = 0
    let right = arr.length - 1
    for (let i = 0; i < arr.length; i++)
        if (left <= right) {
            let temp = arr[left]
            arr[left] = arr[right]
            arr[right] = temp
            left++
            right--
        }
    return arr
}

// console.log(reverseArray([1, 2, 3, 4, 5]));
// console.log(reverseArray([10, 20, 30]));
// console.log(reverseArray([7]));
// console.log(reverseArray([]));


// Question 2 – Check Palindrome

// Problem statement:

// Given a string str, check whether it is a palindrome using Two Pointers.

// A palindrome is a string that reads the same forward and backward.

// Constraints:
// - Use Two Pointers.
// - Don't use reverse().
// - Don't create another string.
// - Target O(n) time complexity.
// - Target O(1) extra space.


function isPalindrome(str) {
    let left = 0
    let right = str.length - 1
    while (left <= right) {
        if (str[left] !== str[right]) {
            return false
        }
        left++
        right--
    }
    return true

}

// console.log(isPalindrome("madam"));    // true
// console.log(isPalindrome("hello"));    // false
// console.log(isPalindrome("racecar"));  // true
// console.log(isPalindrome("a"));        // true
// console.log(isPalindrome(""));         // true
// console.log(isPalindrome("abba"));     // true


// Question 3  – Check Palindrome Number


// Problem statement:

// Given an integer num, check whether it is a palindrome number.
// A number is a palindrome if it reads the same forward and backward.
// Constraints
// - Use Two Pointers.
// - Don't convert the number into a string.
// - Don't use reverse().
// - Don't create another array.
// - Target O(n) time complexity, where n is the number of digits.
// - Target O(1) extra space.

function isPalindromeNumber(num) {
    if (num < 0) return false;
    if (num === 0) return true;
    let left = 0
    let right = Math.floor(Math.log10(num));
    while (left <= right) {
        let leftDigit = Math.floor(num / Math.pow(10, left)) % 10
        let rightDigit = Math.floor(num / Math.pow(10, right)) % 10;
        if (leftDigit !== rightDigit) {
            return false;
        }

        left++;
        right--;
    }
    return true

}

console.log(isPalindromeNumber(121));   // true
console.log(isPalindromeNumber(123));   // false
console.log(isPalindromeNumber(1221));  // true
console.log(isPalindromeNumber(7));     // true
console.log(isPalindromeNumber(-121));  // false
console.log(isPalindromeNumber(10));    // false
