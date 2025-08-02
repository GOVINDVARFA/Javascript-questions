// 19. Write a JavaScript conditional statement to sort three numbers. Display an alert box to show the results.
// Sample numbers : 0, -1, 4
// Output : 4, 0, -1

function sortNum(n1,n2,n3){
    let number = [n1,n2,n3];
    number.sort(function(a,b){
        return b-a ;
    });
    console.log(`sorted number : ${number.join(",")}`)
}
sortNum(23,4,7);