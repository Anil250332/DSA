// Given an integer array nums sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order.

 

// Example 1:

// Input: nums = [-4,-1,0,3,10]
// Output: [0,1,9,16,100]
// Explanation: After squaring, the array becomes [16,1,0,9,100].
// After sorting, it becomes [0,1,9,16,100].
// Example 2:

// Input: nums = [-7,-3,2,3,11]
// Output: [4,9,9,49,121]
 

// Constraints:

// 1 <= nums.length <= 104
// -104 <= nums[i] <= 104
// nums is sorted in non-decreasing order.
 

// Follow up: Squaring each element and sorting the new array is very trivial, could you find an O(n) solution using a different approach?


/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function (nums) {
    // let ans =[];
    // for(let i=0;i<nums.length;i++){
    //     ans.push(nums[i]*nums[i]);
    // }
    // return ans.sort((a,b) => a-b)


    let negative = [];
    let positive = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] >= 0) {
            positive.push(nums[i] * nums[i])
        } else {
            negative.push(nums[i] * nums[i])
        }
    }
    console.log(positive, negative)
    let i = negative.length - 1;
    let j = 0;
    let n = 0;
    let finalans = [];
    while (n < nums.length) {

        if (i < 0) {
            finalans.push(positive[j]);
            j++;
        }
        else if (j >= positive.length) {
            finalans.push(negative[i]);
            i--;
        }
        else if (negative[i] >= positive[j]) {
            finalans.push(positive[j]);
            j++;
        }
        else {
            finalans.push(negative[i]);
            i--;
        }
        n++;
    }
    return finalans;

};