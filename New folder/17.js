// 17.Write a JavaScript program that displays the largest integer among two integers.

function check(a,b){
    if(a>b){
        console.log (`${a} is largest`)
    }
    else if(b>a){
        console.log(`${b} is largest`)
    }
    else{
        console.log(`${a}:${b} both are equal`)
    }
}
check(5,4);