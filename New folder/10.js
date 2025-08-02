// 10.Traffic light
// Write a javascript program that will check for the following conditions:
// * If the light is green – Car is allowed to go
// * If the light is yellow – Car has to wait
// * If the light is red – Car has to stop
// * Other signal – unrecognized signal. Example black, blue, etc…

function check(){
    let signal = "red";

    if(signal=="green"){
        console.log("car is allowed to go");
    }
    
    else if(signal=="yellow"){
    console.log("car has to wait");
    }
    else if(signal == "red"){
        console.log("car has to stop")
}
    else{
        console.log("unrecognise signal")
    }
}
check();