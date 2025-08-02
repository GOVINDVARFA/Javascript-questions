// .print sum of odd elements from array??

function sumOdd(arr){
    let oddArr = arr.filter((num)=> num%2 !== 0);
    console.log(oddArr);
    let sumArr = oddArr.reduce((pre,curr)=> pre+curr,0);
    console.log(sumArr);
}
let number = [1,2,3,4,5,6,7,8,9];
sumOdd(number);
