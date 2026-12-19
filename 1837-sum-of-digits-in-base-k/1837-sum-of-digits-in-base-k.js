/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var sumBase = function(n, k) {
   let sum=0

   while(n>0){
    let rem=n%k
    sum+=rem
    n=Math.floor(n/k)
    
   }
   return sum
};