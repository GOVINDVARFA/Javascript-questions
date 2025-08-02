// 12.Write a  program to find those numbers which are divisible by 7 and multiples of 5, between 1500 and 2700 (both included).

function findDivisibleNumbers() {
  const result = [];

  for (let i = 1500; i <= 2700; i++) {
    if (i % 7 === 0 && i % 5 === 0) {
      result.push(i);
    }
  }

  console.log("Numbers divisible by 7 and multiples of 5 between 1500 and 2700:");
  console.log(result.join(", "));
}

// Call the function
findDivisibleNumbers();
