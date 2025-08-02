// Calculate the sum of all the numbers in the following array var numbersArray = [1,13,22,123,49]

let numbersArray = [1,13,22,123,49];

let newArray = numbersArray.reduce((pre,curr)=> pre+curr,0);

console.log(`sum of array is ${newArray}`);
