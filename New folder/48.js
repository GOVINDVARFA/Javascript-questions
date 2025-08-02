//print all odd elements from array??

function Odd(arr){
    let oddElement = arr.filter((num)=> num%2!==0);
    console.log(oddElement); 
}
let array = [1,2,3,4,5,6,7,8,9];
Odd(array);