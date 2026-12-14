/**
 * @param {string} s
 * @param {number} k
 * @param {character} fill
 * @return {string[]}
 */

    var divideString = function(s, k, fill) {
    let arr = [];

    for (let i = 0; i < s.length; i += k) {
        let str = s.slice(i, i + k);

        while (str.length < k) {
            str += fill;
        }

        arr.push(str);
    }

    return arr;

};