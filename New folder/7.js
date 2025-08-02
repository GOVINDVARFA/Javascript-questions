//7.take values  of length and breath of a rectangle from user and check if it is square or not?/
// Get input from the user

function check(length,breath){
    if(length==breath){
        return `It is square`
    }
    else{
        return `It is not square`
    }
}
console.log(check(13,12))