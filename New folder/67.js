//.Write a JavaScript function to uncapitalize the first letter of each word of a string.

function uncapitalizeFirst(str){
    return str
    .split(' ')
    .map(item => item.charAt(0).toLowerCase() + item.slice(1) )
    .join(' ');
}
let sentence = "THIS IS MY PAGE";
let result = uncapitalizeFirst(sentence);

console.log(result);