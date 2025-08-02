//.Write a JavaScript function to reverse words in a given string

function reverse(str){
    return str 
    .split(' ')
    .reverse()
    .join(' ')
}
let sentence = "this is a dog";
let result = reverse(sentence);

console.log(result);