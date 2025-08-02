//Write a JavaScript function to capitalize the first letter of each word in a string.

function capitalize(str){

    return str.split(' ')
    .map(item=>item.charAt(0).toUpperCase() + item.slice(1))
    .join(' ');
}
let sentence = "this is my page";
let result = capitalize(sentence);

console.log(result);