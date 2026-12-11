/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNonDuplicate = function(nums) {
    let freq={}
    for(let num of nums){
        freq[num]=(freq[num]||0)+1
    }
    for(let i in freq){
        if(freq[i]==1){
            // console.log(i)
            return Number(i)

        }
    }
    
};