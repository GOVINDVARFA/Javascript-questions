// Write a JS code to find duplicate values in a given array

const a = [1, 2, 3, 4, 5, 2, 3, 6];
let dupli = a.filter((value, index) => 
	a.indexOf(value) !== index && a.lastIndexOf(value) === index);

console.log(dupli);