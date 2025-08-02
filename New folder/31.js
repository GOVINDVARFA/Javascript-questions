// .prints all the even numbers of a 2D array using for loops and ‘%’ operator.

var twoDArray = [
    [1, 13, 22],
    [4, 5, 6],
    [7, 8,4, 9],
    [10, 12, 14]
];
for (let i=0; i<twoDArray.length ; i++){
    for(let j=0; j<twoDArray[i].length; j++){
        if(twoDArray[i][j] % 2 == 0 ){
            console.log(twoDArray[i][j]);
        }
        
    }
}

