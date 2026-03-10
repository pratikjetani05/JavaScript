//defintion
function myname(){
    console.log("P");
    console.log("R");
    console.log("A");
    console.log("T");
    console.log("I");
    console.log("K");
}

//function call

// myname()

//fnction defintion time is called parameters

// function addTwoNumbers(number1 , number2){
//     console.log(number1 + number2);
// }

function addTwoNumbers(number1 , number2){
        //  console.log(number1 + number2);

        // let result = number1 + number2
        // return result

        return number1 + number2
     }

//fnction call time is called arguments
const result = addTwoNumbers(3,4)

// console.log("Result :", result);

function userLogin(username){
    return `${username} just logged in`
}

// console.log(userLogin("Pratik"));

// ====================================================================================

// the parameter before ...(dots) are called the rest or sparde
// the usee case called that differeance name

function calculatecart (...num1)  {
    return num1
}
// console.log(calculatecart(200,300,400));

const user = {
    name : "Pratik",
    price : 2000
}

function handleObject(anyobject) {
    console.log(`the user ${anyobject.name} and price is ${anyobject.price}`);
}

handleObject(user)

