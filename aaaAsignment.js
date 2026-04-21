function greet(name){
    return name  || "Guest";
}
test('returns Guest when name is empty', () => {
    const name = "Faith";
    const result = greet(name);
    expect(result).toBe("Faith");
})
function toggle(value){
    return !value;
}
test('toggles boolean value', () => {
    const input = 5;
    const result = toggle(input);
    expect(result).toBe(false);
});
function addItem(arr, item){
    arr.push(item);
    return arr;
}
test('adds item to array', () => {
    const arr = [1,2,3];
    const item = 4;
    const result = addItem(arr, item);
    expect(result).toEqual([1,2,3,4]);

});
function removeItem(arr, item){
return arr.filter(i => i !== item);
}
test('removes item from an array', () => {
    const arr = [4,5,6];
    const item = 4;
    const result = removeItem(arr, item);
    expect(result).toEqual();
})
function isValidPassword(password){
    return password.length >= 6;
}
test('returns true for valid password length', () => {
    const password = "sandraa1";
    const result = isValidPassword(password);
    expect(result).toBe(true);
})
function isValidPassword(password){
    return password.length >= 6; 
}
test('returns true for valid password length', () => {
    const password = "karangwa";
    const result = isValidPassword(password);
    expect(result).toBe(true);
})
function isValidPassword(password){
return password.length >= 6;
}
test('returns false for invalid password length', () => {
    const password = "s123";
    const result = isValidPassword(password);
    expect(result).toBe(false);
})
function isValidPassword(password){
    return password.length >= 6; 
}
test('returns false for just below minimum length', () => {
    const password = "sandr";
    const result = isValidPassword(password);
    expect(result).toBe(false);
})
function isValidPassword(password){
return password.length >= 6;
}
test('returns false for empty input', () => {
    const password = "";
    const result = isValidPassword(password);
    expect(result).toBe(false);
})
function isValidPassword(password){
return password.length >= 6;
}
test('returns true for boundary length', () => {
    const password = "sandra";
    const result = isValidPassword(password);
    expect(result).toBe(true);

})
function containsWord(sentence, word){
return sentence.includes(word);
}
test('return true if sentence contains word', () => {
    const sentence = "i love food";
    const word = "i";
    const result = containsWord(sentence, word);
    expect(result).toBe(true);
})
function containsWord(sentence, word){
return sentence.includes(word);
}
test('return true if word is written partially', () => {
    const sentence = "peekaboo";
    const word = "peek";
    const result = containsWord(sentence, word);
    expect(result).toBe(true);
})
function containsWord(sentence, word){
return sentence.includes(word);
}
test('returns false if sentence does not contain word', () => {
    const sentence = "i love Jesus";
    const result = containsWord(sentence, "like");
    expect(result).toBe(false);
})
function containsWord(sentence, word){
return sentence.includes(word);
}
test('returns false if the word is in capital letters', () => {
    const sentence = "we are grateful";
    const result = containsWord(sentence, "We");
    expect(result).toBe(false);
})
function containsWord(sentence, word){
return sentence.includes(word);
}
test('returns true if both the sentence and the word are empty', () => {
    const sentence = "Hello";
    const result = containsWord(sentence, "");
    expect(result).toBe(true);
})
function addItem(arr, item){
    arr.push(item);
    return arr;
}
test('adds item to array', () => {
    const arr = [1,2,3];
    const item = 9;
    const result = addItem(arr, item);
    expect(result). toEqual([1,2,3,9]);
    })
function addItem(arr, item){
arr.push(item);
return arr;
}
    test('adds item to array', () => {
        const arr = ["app"]
        const result = addItem(arr, "book");
        expect(result).toEqual(["app","book"]);
    })
function addItem(arr, item){
arr.push(item);
return arr;
}
test('adds duplicate item to array', () =>{
    const arr = [1.2];
    const item = 1;
    const result = addItem(arr, item);
    expect(result). toEqual([1,1,2]);
})
function addItem(arr, item){
arr.push(item);
return arr;
}
test('add item to an empty array', () => {
    const arr = [];
    const item = ["Bible"];
    const result = addItem(arr, item);
    expect(result).toEqual(["Bible"]);
})
function addItem(arr, item){
arr.push(item);
return arr;
}
test('adds empty item to array', () => {
    const arr = [1,2,3];
    const result = addItem(arr, "");
    expect(result).toEqual([1,2,3,""]);
})
