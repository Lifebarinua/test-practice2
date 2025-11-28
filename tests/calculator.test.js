const calculator= require('../src/calculator');

test('works with addition', ()=>{
    expect(calculator.add(2, 4)).toBe(6);
});
test('works with subtraction', ()=>{
    expect(calculator.subtract(9, 4)).toBe(5);
});
test('works with division', ()=>{
    expect(calculator.divide(12, 6)).toBe(2);
});
test('works with multiplication', ()=>{
    expect(calculator.multiply(7, 3)).toBe(21);
});