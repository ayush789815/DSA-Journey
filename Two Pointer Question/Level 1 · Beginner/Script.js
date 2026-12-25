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
    let origina = num
    let reversed = 0
    while (num > 0) {
        let digit = num % 10
        reversed = reversed * 10 + digit
        num = Math.floor(num / 10)
    }
    return origina === reversed

}



// console.log(isPalindromeNumber(121));   // true
// console.log(isPalindromeNumber(123));   // false
// console.log(isPalindromeNumber(1221));  // true
// console.log(isPalindromeNumber(7));     // true
// console.log(isPalindromeNumber(-121));  // false
// console.log(isPalindromeNumber(10));    // false




// Question 4 – Swap First and Last Elements
// Two Pointers
// Problem statement:

// Given an array of integers, swap the first and last elements using Two Pointers.

// Return the modified original array.

// Constraints
// - Use Two Pointers.
// - Don't create another array.
// - Don't use reverse().
// - Modify the original array.
// - Target O(1) time complexity.
// - Target O(1) extra space.
function swapFirstLast(arr) {
    if (arr.length < 2) return arr
    let left = 0
    let right = arr.length - 1

    let temp = arr[left]
    arr[left] = arr[right]
    arr[right] = temp

    return arr
}

// console.log(swapFirstLast([10, 20, 30, 40, 50]));
// // [50, 20, 30, 40, 10]

// console.log(swapFirstLast([1, 2]));
// // [2, 1]

// console.log(swapFirstLast([7]));
// // [7]

// console.log(swapFirstLast([]));
// // []



function printFromBothEnds(arr) {
    if (arr.length - 1 < 0) return []
    let left = 0;
    let right = arr.length - 1;
    let results = []
    while (left < right) {
        results.push(arr[left])
        results.push(arr[right])
        left++
        right--
    }
    if (arr[left] === arr[right]) {
        results.push(arr[left])
    }
    // console.log(results)

}

// printFromBothEnds([1, 2, 3, 4, 5]);
// // 1 5 2 4 3

// printFromBothEnds([10, 20, 30, 40]);
// // 10 40 20 30

// printFromBothEnds([7]);
// // 7

// printFromBothEnds([]);
// // No output


// Question 6  – Compare Two Arrays

// Problem statement
// Given two arrays of integers, check whether both arrays contain exactly the same elements in the same order.

// Return true if both arrays are identical; otherwise, return false.
// Constraints
// - Use Two Pointers.
// - Don't use JSON.stringify().
// - Don't use every() or some().
// - Don't create another array.
// - Target O(n) time complexity.
// - Target O(1) extra space.

function compareArrays(arr1, arr2) {
    if (arr1.length !== arr2.length) return false
    let left = 0
    let right = 0
    while (left < arr1.length && right < arr2.length) {
        if (arr1[left] !== arr2[right]) {
            return false
        }
        left++
        right++
    }
    return true
}

// console.log(compareArrays(
//     [1, 2, 3, 4],
//     [1, 2, 3, 4]
// )); // true
// console.log(compareArrays(
//     [1, 2, 3],
//     [1, 3, 2]
// )); // false
// console.log(compareArrays(
//     [10, 20],
//     [10, 20, 30]
// )); // false
// console.log(compareArrays([], [])); // true
// console.log(compareArrays([5], [5])); // true

// Question 7  – Reverse a String

// Problem statement
// Given a string str, reverse the string using Two Pointers.
// Return the reversed string.

// Constraints
// - Use Two Pointers.
// - Don't use reverse().
// - Don't create another array.
// - Don't use built-in reverse methods.
// - Target O(n) time complexity.
// - Target O(n) space complexity for the returned string.


function reverseString(str) {
    let left = 0
    let right = str.length - 1
    let leftResult = ""
    let rightResult = ""
    while (left < right) {
        rightResult = rightResult + str[right]
        leftResult = str[left] + leftResult
        left++
        right--
    }
    if (left === right) {
        leftResult = str[left] + leftResult
    }


    let results = rightResult + leftResult
    return results
}

// console.log(reverseString("hello"));      // "olleh"
// console.log(reverseString("javascript")); // "tpircsavaj"
// console.log(reverseString("madam"));      // "madam"
// console.log(reverseString("a"));          // "a"
// console.log(reverseString(""));           // ""


// Question 8  – Count Matching Pairs
// Problem statement
// Given an array of integers, count how many pairs of elements have the same value.
// A pair consists of two different indices (i, j) where i < j and arr[i] === arr[j].
// Important: Count every unique index pair, not just every distinct value.
// Constraints
// - Use Two Pointers.
// - Don't use Map or Set.
// - Don't use filter(), reduce() or forEach().
// - Don't create another array.
// - Don't count an element paired with itself.
// - Target O(n²) time complexity.
// - Target O(1) extra space.

function countMatchingPairs(arr) {
    let count = 0
    for (let left = 0; left < arr.length - 1; left++) {
        let right = left + 1
        while (right < arr.length) {
            if (arr[left] === arr[right]) {
                count++
            }
            right++
        }
    }
    return count

}

// console.log(countMatchingPairs([1, 2, 3, 2, 1])); // 2
// console.log(countMatchingPairs([5, 5, 5]));       // 3
// console.log(countMatchingPairs([1, 2, 3, 4]));    // 0
// console.log(countMatchingPairs([7, 7]));          // 1
// console.log(countMatchingPairs([]));              // 0



// Question 9 – Find Target in Sorted Array

// Problem statement
// Given a sorted array of integers and a target value, determine whether the target exists in the array using Two Pointers.

// Return true if the target exists; otherwise, return false.

// Constraints
// - Use Two Pointers.
// - Array is sorted in ascending order.
// - Don't use includes(), indexOf() or find().
// - Don't create another array.
// - Target O(n) time complexity.
// - Target O(1) extra space.

function findTarget(arr, target) {
    let left = 0
    let right = arr.length - 1
    while (left <= right) {
        let mid = Math.floor((left + right) / 2)
        if (arr[mid] === target) {
            return mid
        }
        if (target > arr[mid]) {
            left = mid + 1
        }
        else {
            right = mid - 1
        }
    }
    return -1
}

// console.log(findTarget([1, 2, 3, 4, 5], 3)); // true
// console.log(findTarget([1, 2, 3, 4, 5], 8)); // false
// console.log(findTarget([2, 4, 6, 8], 2));    // true
// console.log(findTarget([2, 4, 6, 8], 8));    // true
// console.log(findTarget([], 5));               // false


// Question 10 – Check if Two Elements Sum to Target
// Given an array of integers and a target value, determine whether any two different elements in the array add up to the target.
// Constraints:
// - Use the Two Pointers technique.
// - Array is sorted in ascending order.
// - Do not use nested loops.
// - Do not use Set or Map.
// - Target time complexity: O(n).
// - Extra space: O(1).

function hasPairWithSum(arr, target) {
    let left = 0
    let right = arr.length - 1
    while (left < right) {
        if (arr[left] + arr[right] === target) return true
        if (arr[left] + arr[right] <= target) {
            left = left + 1
        } else {
            right = right - 1
        }

    }
    return false
}

// console.log(hasPairWithSum([1, 2, 3, 4, 5], 7));  // true
// console.log(hasPairWithSum([1, 2, 3, 4, 5], 10)); // false
// console.log(hasPairWithSum([2, 4, 6, 8], 10));    // true
// console.log(hasPairWithSum([1, 1, 3, 5], 2));     // true
// console.log(hasPairWithSum([], 5));                // false


// Question 11  – Remove Duplicates from Sorted Array
// Problem statement:
// Given a sorted array of integers, remove duplicate elements in-place so that each unique element appears only once.
// Return the number of unique elements (k).
// The first k elements of the array should contain the unique values in their original order.

// Constraints
// - Use the Two Pointers technique.
// - Array is sorted in ascending order.
// - Modify the original array (in-place).
// - Do not create another array.
// - Do not use Set or filter().
// - Target time complexity: O(n).
// - Extra space: O(1).



function removeDuplicates(arr) {
    if (arr.length === 0) return 0;
    let left = 0
    let right = 1
    while (right < arr.length) {
        if (arr[left] != arr[right]) {
            left++
            arr[left] = arr[right]
        }
        right++
    }
    return left + 1
}

// let arr1 = [1, 1, 2, 2, 3];
// console.log(removeDuplicates(arr1)); // 3
// console.log(arr1);                   // [1, 2, 3, _, _]

// let arr2 = [1, 1, 1, 1];
// console.log(removeDuplicates(arr2)); // 1

// let arr3 = [1, 2, 3, 4];
// console.log(removeDuplicates(arr3)); // 4

// let arr4 = [];
// console.log(removeDuplicates(arr4)); // 0


// Question 12 – Move Zeros to the End
// Problem statement:
// Given an integer array, move all zeros to the end while maintaining the relative order of all non-zero elements.
// Modify the original array in-place.
// Constraints
// - Use Two Pointers.
// - Modify the original array.
// - Do not create another array.
// - Do not use filter(), sort() or splice().
// - Time complexity: O(n).
// - Extra space: O(1).

function moveZeroes(arr) {
    let left = 0
    let right = 0
    while (right < arr.length) {
        if (arr[right] != 0) {
            let temp = arr[left]
            arr[left] = arr[right]
            arr[right] = temp
            left++
        }
        right++
    }
    return arr
}

// let arr1 = [0, 1, 0, 3, 12];
// moveZeroes(arr1);
// console.log(arr1); // [1, 3, 12, 0, 0]

// let arr2 = [0, 0, 1];
// moveZeroes(arr2);
// console.log(arr2); // [1, 0, 0]

// let arr3 = [1, 2, 3];
// moveZeroes(arr3);
// console.log(arr3); // [1, 2, 3]

// let arr4 = [0, 0, 0];
// moveZeroes(arr4);
// console.log(arr4); // [0, 0, 0]

//  Question 13  – Reverse Only Vowels of a String
// Given a string, reverse only its vowels while keeping all consonants in their original positions.
// Vowels: a, e, i, o, u (both uppercase and lowercase).
// Constraints
// - Use Two Pointers (left and right).
// - Do not use reverse().
// - Do not use regular expressions.
// - Preserve consonant positions.
// - Time complexity: O(n).
// - Extra space: O(n) is acceptable for the resulting string.

function reverseVowels(str) {
    let copyString = str.split("")
    let vowel = new Set(["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"])
    let left = 0
    let right = str.length - 1
    while (left < right) {
        while (left < right) {
            if (!vowel.has(str[left])) {
                left++
            } else {
                break
            }
        }
        while (left < right) {
            if (!vowel.has(str[right])) {
                right--
            } else {
                break
            }
        }
        if (left < right) {
            let temp = copyString[left]
            copyString[left] = copyString[right]
            copyString[right] = temp
        }
        left++
        right--
    }
    return copyString.join("")

}

// console.log(reverseVowels("hello"));    // "holle"
// console.log(reverseVowels("leetcode")); // "leotcede"
// console.log(reverseVowels("AEIOU"));    // "UOIEA"
// console.log(reverseVowels("rhythm"));   // "rhythm"
// console.log(reverseVowels("aA"));       // "Aa"


// Question 14 – Valid Palindrome
// Problem: Given a string, check whether it is a palindrome after:
// - Converting uppercase letters to lowercase.
// - Ignoring spaces and punctuation.
// - Considering only letters and numbers.
// Constraints:
// - Use Two Pointers.
// - Don't use reverse().
// - Don't create a reversed string.
// - Target O(n) time complexity.
// - Aim for O(1) auxiliary space.
function isValidPalindrome(str) {
    let left = 0
    let right = str.length - 1
    while (left < right) {
        while (left < right && !/[a-zA-Z0-9]/.test(str[left])) {
            left++
        }
        while (left < right && !/[a-zA-Z0-9]/.test(str[right])) {
            right-- 
        }
        if(str[left].toLowerCase()!==str[right].toLowerCase()){
            return false
        }
        left++
        right--
    }
    return true
}

// console.log(isValidPalindrome("A man, a plan, a canal: Panama")); // true
// console.log(isValidPalindrome("race a car"));                      // false
// console.log(isValidPalindrome(" "));                               // true
// console.log(isValidPalindrome("No lemon, no melon"));              // true
// console.log(isValidPalindrome("0P"));                              // false