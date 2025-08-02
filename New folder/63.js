//.Write a JavaScript function that takes a string with both lowercase and upper case letters as a parameter. It converts upper case letters to lower case, and lower case letters to upper case.

function swapCase(str){
    return str
    .split(' ')
    .map(item => item == item.toUpperCase() ? item.toLowerCase() : item.toUpperCase() )
    .join(' ');
}
let sentence = "this IS my WORLD";
let result = swapCase(sentence);

console.log(result);