/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArrayByParity = function(nums) {
    let res1=[]
    let res2=[]
    for(let i=nums.length-1;i>=0;i--){
        if(nums[i]%2==0){
            res1.push(nums[i])

        }else{
            res2.push(nums[i])
        }
        

    }
    return [...res1,...res2]
    // console.log(s)
    // console.log(res2)
}