// Write a JS code to find the largest number in an array

function largestArr(arr){
    return Math.max(...arr)
}
let num = [1,2,3,4,5]
console.log(`the largest arry is ${largestArr(num)}`)