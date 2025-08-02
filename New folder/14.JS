// 14.Check if a triangle is equilateral, scalene, or isosceles

function check(side1,side2,side3){
    if(side1 == side2 && side2 == side3){
        console.log("triangle is equilateral");
    }
    else if(side1 == side2 || side2 == side3 || side1 == side3){
        console.log("triangle is isosceles");
    }
    else{
        console.log("triangle is scalene")
    }
}
check(2,2,2);
check(1,2,3);
check(2,3,2);