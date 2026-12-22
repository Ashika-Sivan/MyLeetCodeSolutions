/**
 * @param {string[]} strs
 * @return {number}
 */
var maximumValue = function(strs) {
    let des=[]
    for(let i=0;i<strs.length;i++){
        if(/[a-zA-Z]/.test(strs[i]) && /[0-9]/.test(strs[i])){
            des.push(strs[i].length)

        }else if(!isNaN(strs[i])){
            des.push(Number(strs[i]))

        }else if(/^[a-zA-Z]+$/.test(strs[i])){
            des.push(strs[i].length)
        }

        
    }
    return Math.max(...des)
    
    
};