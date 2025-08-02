// Write a JS code to print the Fibonacci series for a given value of N

function fibonacci(n){
    let a = 0 , b = 1, c ;

    for(let i=1; i<=n; i++ ){
        console.log(a);
        c = a+b; 
        a = b;
        b = c;
    }
}
fibonacci(10);