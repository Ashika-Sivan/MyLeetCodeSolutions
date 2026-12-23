/**
 * @param {string} word
 * @return {boolean}
 */
var equalFrequency = function(word) {
    for(let i = 0; i < word.length; i++) {

        let freq = {};

        for(let j = 0; j < word.length; j++) {
            if(i !== j) {
                freq[word[j]] = (freq[word[j]] || 0) + 1;
            }
        }

        let values = Object.values(freq);

        let everyFind = values.every(x => x === values[0]);

        if(everyFind) {
            return true;
        }
    }

    return false;
};
