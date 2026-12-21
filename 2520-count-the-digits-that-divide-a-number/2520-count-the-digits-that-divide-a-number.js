/**
 * @param {number} num
 * @return {number}
 */
var countDigits = function(num) {
    let spl=num.toString().split('').map((x)=>Number(x))
let final=[]
    for(let i=0;i<spl.length;i++){
      if(num%spl[i]==0){
        // console.log(spl[i])
        final.push(spl[i])
      }
    }
    
   
   return final.length


}