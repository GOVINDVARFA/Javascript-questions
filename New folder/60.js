//.Write a JavaScript function to split a string and convert it into an array of words.

function splitString(str){
    return str.split(' ');
}
let sentence = "this is an array"
let result = splitString(sentence);

console.log(result);