// print fabinocci series??

function fabinocci(n){
    let a = 0 , b = 1 , c;

    for (let i=1; i<=n; i++){
        console.log(a);
         let c = a+b;
             a = b;
             b = c;
    }
}
fabinocci(10)