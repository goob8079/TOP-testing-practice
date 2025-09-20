function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverseString(str) {
    return str.split("").reverse().join("");
}

const calculator = {
    add: function(a, b) {
        return a + b;
    },
    subtract: function(a, b) {
        return a - b;
    },
    divide: function(a, b) {
        if (b === 0) throw new Error("Cannot divide by 0");
        return a / b;
    },
    multiply: function(a, b) {
        return a * b;
    }
}

function ceasarCipher(str, shift) {
    
}

module.exports = { capitalize, reverseString, calculator };