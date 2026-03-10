//singleton
// Another way to vreate a object 
// object.create 
// The use of singleton use in this objects
//this is called constructor method to craete a object

//Symbol data type syntax

const mysym = Symbol("Key1")

// [mysym]: "myKey1" This is proper use of symbol in object
// object key declare in the square brackets []


// object literals
const user = {
    name: "Pratik",
    "full name "  : "Pratik Jetani",
    [mysym]: "myKey1",
    age : 20,
    location : "Gandhinagar",
    Email : "pratik@gmail.com" ,
    isloogedIn : false
}

// console.log(user.Email);
// console.log(user["Email"]);
// console.log(user[mysym]);

//"full name "  : "Pratik Jetani" In this case we can use object with the dot
// use with the square brackets[]

//change object values
user.location = "Surat"

//freeze the object means we can't cahnge the value of object

// Object.freeze(user)
user.location = "Ahemedabad"
// console.log(user);


user.greeting = function(){
    console.log("Hello Js User");
}

user.greetingTwo = function(){
    console.log(`Hello Js User , ${this.Email}`);
}

// console.log(user.greeting);
console.log(user.greeting());

console.log(user.greetingTwo());

