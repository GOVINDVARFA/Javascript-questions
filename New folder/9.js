//9.a student will not be allowed to sit in exam her attendance is less than 75% take following input from user number of classes held ,number of clasees attend is student to sit in exam or not??
//if_elif_else example

function attendance(){
    let totalClass = 50 ;
    let classAttend = 38 ;
    let attendancePercentage = (classAttend/totalClass)*100 ;
    
    if(attendancePercentage >= 75){
        return `you are eligible for sit in exam attendance is ${attendancePercentage}`;
    }
    else{
        return `you are not allowed to sit in exam due to low attendance ${attendancePercentage}`;
    }
}
console.log(attendance());