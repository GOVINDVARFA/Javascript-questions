// 20. Write a JavaScript conditional statement to find the largest of five numbers. Display an alert box to show the results.
// Sample numbers : -5, -2, -6, 0, -1

let a = 5, b = -2, c = -6, d = 0, e = -1;
let largest;

if (a >= b && a >= c && a >= d && a >= e) {
  largest = a;
} else if (b >= a && b >= c && b >= d && b >= e) {
  largest = b;
} else if (c >= a && c >= b && c >= d && c >= e) {
  largest = c;
} else if (d >= a && d >= b && d >= c && d >= e) {
  largest = d;
} else {
  largest = e;
}

console.log(`The largest number is: ${largest}`);
