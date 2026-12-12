class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let left = 0;
        let right = nums.length -1

        while (left < right) {
            let result = nums[left] + nums[right]
            if (result === target) {return [left+1,right+1]}
            if (result < target) {
                left++
            } else {
            right--
            }
        }
        return []
    }
}
