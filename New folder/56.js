//Write a JavaScript program to remove duplicate items from an array 

function removeDupli(arr){
    return arr.filter((value,index,self)=> {
        return self.indexOf(value) == index;
    })
}
let array = [1,2,33,44,2,1];
let dupli = removeDupli(array);

console.log(dupli)