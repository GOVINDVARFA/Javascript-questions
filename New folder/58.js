//.Write a JavaScript function that merges two arrays and removes all duplicate elements.
// Test data :
// var array1 = [1, 2, 3];
// var array2 = [2, 30, 1];

function mergeArr(arr){
    return arr.filter((value,index,self)=>{
        return self.indexOf(value) == index ;
    })
}
let arr1 = [1,2,3];
let arr2 = [2,30,1];

let merge = arr1.concat(arr2);
let array = (mergeArr(merge));

console.log(array);
