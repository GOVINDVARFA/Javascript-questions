//8.a company decided to give a bonus of 5% to employee if the year of service is more than 5  years ask user for their salary and year of service and print the net bonus??

function calculate(salary,yearOfService){
    if(yearOfService > 5){
        let bonus = salary*0.05 ;
        console.log(`you are eligible for bonous salary is ${salary} and bonous is ${bonus.toFixed(2)}`);
    }
    else{
        console.log(`you are not eligible for bonous`);
    }
}
calculate(20000, 6); 