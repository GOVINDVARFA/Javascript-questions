// print even elements from array??

function Even(arr){
    let evenArr = arr.filter((num)=> num%2 == 0);
    return evenArr ;  
}
let array = [1,2,3,4,5,6,7,8,9];
console.log(Even(array));