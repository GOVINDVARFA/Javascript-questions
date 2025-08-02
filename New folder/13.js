// 13.Write a js program to count the number of even and odd numbers in a series of numbers
// Sample numbers : numbers = (1, 2, 3, 4, 5, 6, 7, 8, 9)
// findLargest()` finds the largest between two number by using “>” and “=” operator in JavaScript.
// 1. Print num1 is the largest if num1>num2.
// 2. Print num2 is the largest if num1<num2.
// 3. Else print num1 and num2 are equal when num1==num2.

function countEvenOdd(numbers) {
  let evenCount = 0;
  let oddCount = 0;

  for (let num of numbers) {
    if (num % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }

  console.log(`Total numbers: ${numbers.length}`);
  console.log(`Even numbers: ${evenCount}`);
  console.log(`Odd numbers: ${oddCount}`);
}

// Sample numbers
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// Call the function
countEvenOdd(numbers);
