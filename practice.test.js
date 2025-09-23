const { capitalize, reverseString, calculator, ceasarCipher, analyzeArray } = require('./practice');

test('First letter is capitalized', () => {
    expect(capitalize('hello')).toMatch(/Hello/);
});

test('Reverse string', () => {
    expect(reverseString('Gnome')).toMatch(/emonG/);
});

// better to seperate each unit test to more easily determine any failures
test('Calculator', () => {
    expect(calculator.add(1, 3)).toBe(4);
    expect(calculator.subtract(5, 2)).toBe(3);
    expect(calculator.divide(20, 4)).toBe(5);
    expect(calculator.multiply(6, 3)).toBe(18);
});

test('Caeser Cipher', () => {
    expect(ceasarCipher('HeLLo', 3)).toMatch(/KhOOr/);
});

test('Analyze Array', () => {
    const result = {
        average: 4,
        min: 1,
        max: 8,
        length: 6 
    }
    expect(analyzeArray([1,8,3,4,2,6])).toEqual(result);
});