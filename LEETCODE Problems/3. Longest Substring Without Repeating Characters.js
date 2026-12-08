// Given a string s, find the length of the longest substring without duplicate characters.

 

// Example 1:

// Input: s = "abcabcbb"
// Output: 3
// Explanation: The answer is "abc", with the length of 3. Note that "bca" and "cab" are also correct answers.
// Example 2:

// Input: s = "bbbbb"
// Output: 1
// Explanation: The answer is "b", with the length of 1.
// Example 3:

// Input: s = "pwwkew"
// Output: 3
// Explanation: The answer is "wke", with the length of 3.
// Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
 

// Constraints:

// 0 <= s.length <= 105
// s consists of English letters, digits, symbols and spaces.

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
   let low =0;
   let res =0;
   let map = new Map();

   for(let high =0;high<s.length;high++){
    if(map.has(s[high])){
        map.set(s[high], map.get(s[high])+1)
    }else{
        map.set(s[high] ,1);
    }
    while(map.get(s[high]) > 1){
        map.set(s[low], map.get(s[low]) -1);
        if(map.get(s[low]) === 0){
            map.delete(s[low]);
        }
        low++;
    }
    res = Math.max(res,high-low+1)
   }
   return res
};