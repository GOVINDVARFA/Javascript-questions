// 4.compare a no with 17 if no. is gretre than 17 then return absolute diff if not return square of diff??

function comparewith17(n){
    const diff = n-17 ;
    if(n>17){
        return Math.abs(diff);
    }
    else{
        return diff * diff ;
    }
}
console.log(comparewith17(15));
console.log(comparewith17(25));
