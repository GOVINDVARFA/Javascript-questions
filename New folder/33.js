//Write a JS code to find the power of a number using for loop

function find(base,power){
    let result = 1;

    for(let i = 1; i<= power; i++){
        result *= base;
    }
    console.log(`${base} to the power ${power} is : ${result}  `);

}
find(2,3);