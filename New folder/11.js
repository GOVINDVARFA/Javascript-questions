// 11.Write a program to trace your subject mark. Your program should fulfill the following conditions:
// 1. If the subject mark is below 0 and above 100, print “error: mark should be between 0 and 100 only”
// 2. Students will fail in the subject if their mark is below 50.
// 3. Students will pass in the subject if they score 50 and above.
//     1. If subject mark is between 50 and 60, grade student as good.
//     2. If subject mark is between 60 and 80, grade student as very good.
//     3. If subject mark is between 80 and 100, grade student as outstanding.
// Make sure to print their mark in every statement to prove that the condition is fulfilled. Moreover, name, class, and section should be also displayed along with the marks and their grade.

function check(name, studentClass,section,marks){
    console.log(`name : ${name}`);
     console.log(`Student Class :${studentClass}`);
    console.log( `Section :${section}`);
     console.log(`Marks :${marks}`);

    if(marks < 0 || marks > 100){
       return ` “error: mark should be between 0 and 100 only” `
    }
    else if(marks < 50){
       return `you are fail due to low marks`
    }
    else if(marks >= 50 && marks < 60){
       return `student grade is good`
    }
    else if(marks >= 60 && marks < 80){
       return `student grade is very good`
    }
    else if(marks >=80 && marks < 100){
        return `student grade is outstanding`
    }
}
console.log(check("govind" , 12, "A" , 85));