// 6.comapre a two no. and find gretest b/w them?/

function comapre(a,b){
    if(a>b){
     return `${a} is grater than ${b}`
    }
     else if(b>a){
     return `${b} is grater than ${a}`
    }
    else {
        return `both ${a} or ${b} are equal`
    }
}
console.log(comapre(15,15))