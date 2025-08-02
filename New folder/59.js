//Write a JavaScript program that takes an array of numbers and returns the third smallest number.

function thirdSmallest(arr){
      arr.sort((a,b)=> a-b);
    if(arr.length < 3){
      return `array dosent have any element`;
    }
    return arr[3]
}


let array = [1,2,33,4,5,67];

let smallest = (thirdSmallest(array));
console.log(smallest);