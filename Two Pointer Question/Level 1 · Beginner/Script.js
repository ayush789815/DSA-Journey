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


function hasPairWithSum(arr, target) {
    let left = 0
    let right = arr.length - 1
    while (left < right) {
        if (arr[left] + arr[right] === target)   return true
         if (arr[left] + arr[right] <= target) {
        left = left + 1
    } else {
        right = right - 1
    }
          
    }
   return  false
}

console.log(hasPairWithSum([1, 2, 3, 4, 5], 7));  // true
console.log(hasPairWithSum([1, 2, 3, 4, 5], 10)); // false
console.log(hasPairWithSum([2, 4, 6, 8], 10));    // true
console.log(hasPairWithSum([1, 1, 3, 5], 2));     // true
console.log(hasPairWithSum([], 5));                // false