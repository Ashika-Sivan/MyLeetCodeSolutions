/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function(s) {
    let freq={}
    for(let num of s){
        freq[num]=(freq[num]||0)+1
    }
    // console.log(freq)
    let sorted=Object.keys(freq).sort((a,b)=>freq[b]-freq[a])
    // console.log(sorted)
    let res=""
   for(let char of sorted){
    for(let i=0;i<freq[char];i++){
        res+=char
    }
   }
   return res
   
   
   
};