function greet(name){
    return name  || "Guest";
}
test('returns Guest when name is empty', () => {
    const name = "Faith";
    const result = greet(name);
    expect(result).toBe();
})
function toggle(value){
    return !value;
}
test('toogles boolean value', () => {
    const input = 
    const result =
    expect(result).toBe()
});
function addItem(arr, item){
    arr.push(item);
    return arr;
}
test('adds item to array', () => {
    const arr =
    const result =
    expect(result).toEgual();

});
function removeItem(arr, item){
return arr.filter(i => i !== item);
}
test('removes item from an array', () => {
    const arr =
    const result =
    expect(result).toEqual();
})
function isValidPassword(password){
    return password.length >= 6;
}
test('returns true for valid password length', () => {
    const password = 
    const result =
    expect(result).toBe();
})
function isValidPassword(password){
    return password.length >= 6; 
}
function containsWord(sentence, word){
return sentence.includes(word);
}
function addItem(arr, item){
    arr.push
}