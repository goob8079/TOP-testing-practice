function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
    return str.split('').reverse().join('');
}

const calculator = {
    add: function(a, b) {
        return a + b;
    },
    subtract: function(a, b) {
        return a - b;
    },
    divide: function(a, b) {
        if (b === 0) throw new Error('Cannot divide by 0');
        return a / b;
    },
    multiply: function(a, b) {
        return a * b;
    }
}

function ceasarCipher(str, shift) {
    let newStr = '';

    const plainText = [
        'a', 'b', 'c', 'd', 'e',
        'f', 'g', 'h', 'i', 'j',
        'k', 'l', 'm', 'n', 'o',
        'p', 'q', 'r', 's', 't',
        'u', 'v', 'w', 'x', 'y', 'z'
    ]

    for (let char of str) {
        let charLower = char.toLowerCase();
        let i = plainText.indexOf(charLower);

        // check for non-alphabet chars
        // if so, keep in same spot
        if (i === -1) {
            newStr += char;
        } else {
            // wrap around alphabet
            let newIndex = (i + shift) % 26;
            let shiftedChar = plainText[newIndex];
            
            newStr += (char === char.toUpperCase()) ? shiftedChar.toUpperCase() : shiftedChar;
        }

    }

    return newStr;
}

function analyzeArray(arr) {
    if (!Array.isArray(arr)) {
        return 0;
    }

    let avg = (arr) => arr.reduce((prev, curr) => prev + curr) / arr.length;
    let arrMin = Math.min(...arr);
    let arrMax = Math.max(...arr);

    return {
        average: avg(arr),
        min: arrMin,
        max: arrMax,
        length: arr.length 
    }
}

module.exports = { capitalize, reverseString, calculator, ceasarCipher, analyzeArray };