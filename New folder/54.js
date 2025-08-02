//Write a JavaScript program to sort the items of an array

function sortArr(arr){
    return arr.sort((a,b)=> a - b);
}
let array = [1,3,22,44,32,5];
let sortArray = sortArr(array);

console.log(sortArray);