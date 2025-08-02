//print sum of all elements in array??

function sum(arr){
    return arr.reduce((pre,curr)=> pre+curr,0);
}
let number = [1,2,3,4,5];
console.log(sum(number))