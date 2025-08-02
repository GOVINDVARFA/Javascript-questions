// 15.Find check if a year is leap year or not
 
function check(year){
    if(year % 4 ==0 && year % 100!==0 || year %400 == 0){
        console.log(`${year} is a leap year`);
    }
    else{
        console.log(`${year} is not a leap year`)
    }
}
check(2028);
check(2025);