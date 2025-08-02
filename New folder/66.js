//Write a JavaScript function to uncapitalize the first character of a string.

function uncapitalize(str){
    if(str == "") 
        return str ;
    return str.charAt(0).toLowerCase() + str.slice(1) ;
}

let sentence = "HELLO WORLD";
let result = uncapitalize(sentence);
console.log(result);