// check no is perfect or not??

/* ✅ What is a Perfect Number?
A perfect number is a positive integer that is equal to the sum of its proper divisors (excluding itself).
Example:

6 → divisors are 1, 2, 3 → 1 + 2 + 3 = 6 ✅

28 → 1 + 2 + 4 + 7 + 14 = 28 ✅ */

function perfect(num){

    let sum = 0;

    for (let i=1; i< num; i++){
        if(num % i == 0 ){
            sum += i;
        }
    }
        if(sum == num){
            console.log(`number ${num} is perfect`)
        }
        else{
            console.log(`number ${num} is not perfect`)
        }
}
perfect(2)
perfect(6)

