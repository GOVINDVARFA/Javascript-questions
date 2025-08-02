// 18. Write a JavaScript conditional statement to find the sign of the product of three numbers. Display an alert box with the specified sign.
// Sample numbers : 3, -7, 2

function findProductSign(n1,n2,n3){
    let product = n1*n2*n3;
    if(product>0){
        console.log("no is possitive");
    }
    else if(product<0){
        console.log("no is negative");
    }
    else{
        console.log("sign of product is zero");
    }
}
findProductSign(1,1,2);