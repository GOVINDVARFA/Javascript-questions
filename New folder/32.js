//Write a JS code to delete all occurrence of element in given array

function deleteElement(arr,element){
  
    return arr.filter((item)=> item !== element )
}
let numberArray = [1,2,3,4,5,6,7];
let deletearray = 4;

let newArray = deleteElement(numberArray,deletearray);
console.log(newArray);