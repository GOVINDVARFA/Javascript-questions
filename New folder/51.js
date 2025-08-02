// .print sum of even. Elements From array?/

function sumArr(arr){
    let evenArr = arr.filter((num)=> num%2 == 0);
    console.log(evenArr);

    let sumArr = evenArr.reduce((pre,curr)=> pre+curr,0);
    console.log(sumArr);
}
let array = [1,2,3,4,5,6,7,8,9];
sumArr(array);