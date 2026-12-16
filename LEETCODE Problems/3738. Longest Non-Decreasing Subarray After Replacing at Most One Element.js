// You are given an integer array nums.

// You are allowed to replace at most one element in the array with any other integer value of your choice.

// Return the length of the longest non-decreasing subarray that can be obtained after performing at most one replacement.

// An array is said to be non-decreasing if each element is greater than or equal to its previous one (if it exists).

 

// Example 1:

// Input: nums = [1,2,3,1,2]

// Output: 4

// Explanation:

// Replacing nums[3] = 1 with 3 gives the array [1, 2, 3, 3, 2].

// The longest non-decreasing subarray is [1, 2, 3, 3], which has a length of 4.

// Example 2:

// Input: nums = [2,2,2,2,2]

// Output: 5

// Explanation:

// All elements in nums are equal, so it is already non-decreasing and the entire nums forms a subarray of length 5.

 

// Constraints:

// 1 <= nums.length <= 105
// -109 <= nums[i] <= 109​​​​​​​

var longestSubarray = function(nums) {

    let n = nums.length;

    let left = new Array(n).fill(1);
    let right = new Array(n).fill(1);

    let max = 1;
    for (let i = 1; i < n; i++) {

        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }

        max = Math.max(max, left[i]);
    }
    for (let i = n - 2; i >= 0; i--) {

        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }
    for (let i = 0; i < n; i++) {

        if (i > 0) {
            max = Math.max(max, left[i - 1] + 1);
        }

        if (i < n - 1) {
            max = Math.max(max, right[i + 1] + 1);
        }
        if (
            i > 0 &&
            i < n - 1 &&
            nums[i - 1] <= nums[i + 1]
        ) {
            max = Math.max(
                max,
                left[i - 1] + 1 + right[i + 1]
            );
        }
    }

    return max;
};