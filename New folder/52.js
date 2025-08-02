// Write a JavaScript function to clone an array.

function clone(arr){
    return arr.slice()
}
let originalArr = [1,2,3,4,5];
let cloneArr = clone(originalArr);
console.log(cloneArr);