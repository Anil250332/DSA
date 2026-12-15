// Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.

// The overall run time complexity should be O(log (m+n)).

 

// Example 1:

// Input: nums1 = [1,3], nums2 = [2]
// Output: 2.00000
// Explanation: merged array = [1,2,3] and median is 2.
// Example 2:

// Input: nums1 = [1,2], nums2 = [3,4]
// Output: 2.50000
// Explanation: merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.
 

// Constraints:

// nums1.length == m
// nums2.length == n
// 0 <= m <= 1000
// 0 <= n <= 1000
// 1 <= m + n <= 2000
// -106 <= nums1[i], nums2[i] <= 106

var findMedianSortedArrays = function(nums1, nums2) {

    // Always binary search on smaller array
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1);
    }

    let m = nums1.length;
    let n = nums2.length;

    let low = 0;
    let high = m;

    let half = Math.floor((m + n + 1) / 2);

    while (low <= high) {

        let cut1 = Math.floor((low + high) / 2);
        let cut2 = half - cut1;

        let left1 = cut1 === 0
            ? -Infinity : nums1[cut1 - 1];

        let right1 = cut1 === m
            ? Infinity : nums1[cut1];

        let left2 = cut2 === 0
            ? -Infinity : nums2[cut2 - 1];

        let right2 = cut2 === n
            ? Infinity : nums2[cut2];
        if (left1 <= right2 && left2 <= right1) {
            if ((m + n) % 2 === 0) {

                return (
                    Math.max(left1, left2) +
                    Math.min(right1, right2)
                ) / 2;
            }

            return Math.max(left1, left2);
        }

        else if (left1 > right2) {
            high = cut1 - 1;
        }

        else {
            low = cut1 + 1;
        }
    }
};