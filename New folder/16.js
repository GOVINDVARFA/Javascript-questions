// 16.`findGrade()` to find the grade of the student based on the input marks.
// 1. Print “S grade” if marks is between 90 and 100.
// 2. Print “A grade” if marks is between 80 and 90.
// 3. Print “B grade” if marks is between 70 and 80.
// 4. Print “C grade” if marks is between 60 and 70.
// 5. Print “D grade” if marks is between 50 and 60.
// 6. Print “E grade” if marks is between 40 and 50.
// 7. Print “Student has failed” if marks is between 0 and 40.
// 8. Else print “Invalid marks”.

function check(marks){
    if(marks >=90 && marks < 100){
        console.log(`${marks}is S grade`);
    }
    else if(marks >=80 && marks < 90){
        console.log(`${marks}is B grade`);
    }
    else if(marks >=70 && marks < 80){
        console.log(`${marks}is C grade`);
    }
    else if(marks >=50 && marks < 70){
        console.log(`${marks}is D grade`);
    }
    else{
        console.log("student is fail");
    }
}
check(80);