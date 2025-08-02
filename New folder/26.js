//Get the sum of two arrays…actually the sum of all their elements. P.S. Each array includes only integer numbers. Output is a number too.

function sumOfArr(arr1,arr2){
    let sumArr1 = arr1.reduce((pre,curr)=> pre+curr,0);
    let sumArr2 = arr2.reduce((pre,curr)=> pre+curr,0);
    return sumArr1+sumArr2 ;
}

    let array1 = [1,2,3,4,5];
    let array2 = [5,4,3,2,1];

    let totalSum = sumOfArr(array1,array2);
console.log(`the sum of two array is ${totalSum}`);