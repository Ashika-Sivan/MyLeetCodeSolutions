/**
 * @param {number[]} nums
 * @return {number}
 */

var minimumAverageDifference = function (nums) {
    let n = nums.length;

    let totalSum = 0;

    // Calculate total sum
    for (let i = 0; i < n; i++) {
        totalSum += nums[i];
    }

    let leftSum = 0;
    let minDiff = Infinity;
    let result = 0;

    for (let i = 0; i < n; i++) {

        
        leftSum += nums[i];

        let leftAvg = Math.floor(leftSum / (i + 1));

        
        let rightSum = totalSum - leftSum;
        let rightCount = n - i - 1;

        let rightAvg = 0;

        if (rightCount > 0) {
            rightAvg = Math.floor(rightSum / rightCount);
        }

        
        let diff = Math.abs(leftAvg - rightAvg);

      
        if (diff < minDiff) {
            minDiff = diff;
            result = i;
        }
    }

    return result;
};
