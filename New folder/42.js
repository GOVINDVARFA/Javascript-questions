// check no is prime or not??

function isPrime(num) {
//   if (num <= 1) {
//     console.log(`${num} is not a prime number.`);
//     return;
//   }

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      console.log(`${num} is not a prime number.`);
      return;
    }
  }

  console.log(`${num} is a prime number.`);
}

// Example usage:
isPrime(7);   // Prime
isPrime(10);  // Not prime
isPrime(5);   // Not prime
