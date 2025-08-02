//5.comapre a 3 no. if all are equal then return sum of all if not than return sum and thrice of all??

function comapre(a,b,c){
    const sum = a+b+c ;
    if(a==b && b==c){
       return  `number is equal  sum:${sum}`
    }
    else{
        const thrice = sum * 3;
      return   `number is not equal sum:${sum} , thrice is ${thrice}`
    }
}
console.log(comapre(5,5,5));
console.log(comapre(2,5,6));