class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0
        let right = heights.length -1
        let max = 0

        while (left < right) {
            let minHeight = Math.min(heights[left], heights[right])
            let base = right - left
            let current = minHeight * base
            if (current > max) {
                max = current
            }
            if (heights[left] > heights[right]) {
                right--
            }
            else {
                left++
            }
        }
        return max
    }
}
