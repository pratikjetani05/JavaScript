//! simple variable logic to understand
// console.log(age);

// var age; //var is function scoped(Global scope)
// let age; //let is block scoped(Local scope)
// const age; //const is block scoped(Local scope)

// var age; //variable can be redeclared & updated ==> A global scope variable
// let age; //variable cannot be redeclared but can be updated ==> A local/block scope variable
// const age; //variable cannot be redeclared or updated ==> A block scope variable

// console.log(age);

// =================================================================================================================================
// true -> 1
// false -> 0

// string '1' + '1' = '11'  - string
// number 1 + 1 = 2 - number
// string + number = string
// string * number = number

// let a = '1';
// let b = 1;
// console.log(a + b);
// console.log(a * b); 

// =================================================================================================================================
//! Data types

//Primitive types
// number , Boolean , undefined , null, symbol

// null
// let y = null;
// console.log(y);
// console.log(typeof (y)); //object

// undefined
// let z;
// console.log(z);
// console.log(typeof (z)); //undefined

// =========================================================================================

// Reference Type  - Objects, Arrays ,functions

// Objects
// let obj = {
//     name: "Pratik",
//     age: 20
// }
// console.log(obj);
// console.log(obj.name);
// console.log(typeof (obj)); //object

// Arrays
// let arr = [1, 2, 3, 4, 5 , "Pratik" , "hello"];
// console.log(arr);
// console.log(arr[2]);
// console.log(arr[6]);
// console.log(typeof (arr)); //object

// Functions

// let fun = function () {
//     console.log("Hello");
// }
// fun();
// console.log(typeof (fun)); //function 

// ===================================================================================================
// example of object
// const product = {
//     productImg: "https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     productName: "Parker jooter standard Ct ball pen",
//     productRating: 4.5,
//     productDeal:"Deal of the day",
//     productPrice: "$1000",
//     productDiscount: "10% off"
// }

// console.log(product["productName"]);
// console.log(product.productName);

// =================================================================================================================================
//! conditional statement

// if else
 
// let age = 20;
// if (age > 18) {
//     console.log("true");
// } else {
//     console.log("false");
// }

//switch case statement

// switch (true) {
//     case true:
//         console.log("true");
//         break;
//     case false:
//         console.log("false");
//         break;
//     default:
//         console.log("default");
//         break;
// }

// =================================================================================================================================
//? Opratores
// =======================================================================================================================================

//! Arithmetic operator
// + , - , * , / , %(modulus), **(exponent),
// let a = 10;
// let b = 5;
// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// console.log(a / b);
// console.log(a % b);
// console.log(a ** b); 

// ======================================================================================================================
//! Unary operator
// increment, decrement
// let a = 10;
// console.log(a++); // post increment // print value then increment
// console.log(a--); // post decrement // print value then decrement

// console.log(++a); // pre increment // increment value then print
// console.log(--a); // pre decrement // decrement value then print

// =======================================================================================================

//! Assignment operator
// = , += , -= , *= , /= , %= , **=
// let a = 10;
// let b = 5;
// console.log(a += b);
// console.log(a -= b);
// console.log(a *= b);
// console.log(a /= b);
// console.log(a %= b);
// console.log(a **= b); //

// =================================================================================================================================

//! Compariosn operator
// == , === , != , !== , > , < , >= , <=
// let a = 10;
// let b = "10";
// console.log(a == b);
// console.log(a === b); // it will check the value as well as the data type
// console.log(a != b); // it will check the value
// console.log(a !== b); // it will check the value as well as the data type
// console.log(a > b);
// console.log(a < b);
// console.log(a >= b);
// console.log(a <= b);

// =================================================================================================================================

//!Ternary operator
// condition ? true : false

// let a = 10;
// let b = 5;
// console.log(a > b ? "true" : "false");

// =================================================================================================================================

//! Guard operator
// let age ;
// let finalAge = age || 18;
// console.log(finalAge);

// =================================================================================================================================


//! Logical operator
//* && -> and  // any one false it will return false means if both are true it will return true
//* || -> or     // any one true it will return true
//* ! -> not       // opposite
//* ?? -> null coalescing // if left side is null/undefined it will return right side

// if (true && false) {
//     console.log("true");
// } else {
//     console.log("false");
// }

// if (true || false) {
//     console.log("true");
// } else {
//     console.log("false");
// }

// if (!true) {
//     console.log("true");
// } else {
//     console.log("false");
// }

// if (null ?? "hello") {
//     console.log("true");
// } else {
//     console.log("false");
// }

// =================================================================================================================================

//! Loops in JS
//* for loop   -> if You know how many times it will run
//* for in loop  // it help to iterate over object, array
//* for of loop // it help to iterate over array, string    
//* while loop  // if you don't know how many times it will run
//* do while loop  // first it will run then check the condition

// for (let i = 0; i < 10; i++) {
//     console.log(i);
// }

//in this we have itrate over array or object of each key 
// it print the index of the array , object, string

// let obj = {
//     name: "Pratik",
//     age: 20,
//     city: "Nashik"
// }
// for (let i in obj) {
//     console.log(i);
// }


// in this we have itrate ober string of each char 
// for (let i of "hello") {
//     console.log(i);
// }

// let i = 0;
// while (i < 10) {
//     console.log(i);
//     i++;
// }

// let i = 0;
// do {
//     console.log(i);
//     i++;
// } while (i < 10);

// =================================================================================================================================


//! String 

// string is a sequence of characters used to represent text
//     let name = "Pratik";
//     console.log(name.length);
    
// console.log(name[0]);

//Template literals in JS
// let name = "Pratik";
// let age = 20;
// console.log(`My name is ${name} and age is ${age}`);

// String Method in js 
// let name = "Pratik Jetani";
// let str ="hello"
// console.log(name.toUpperCase());
// console.log(name.toLowerCase());
// console.log(name.trim()); // remove the space

// console.log(name.slice(0, 4)); // it will print the string from 0 to 4
// console.log(name.replace("Pratik", "Pratik Jetani")); 
// console.log(name.split(" ")); // it will convert the string into array
// console.log(name.concat(str));


// console.log(name.charAt(4)); // it will print the char at index 4
// console.log(name.repeat(3)); // it will print the string 3 times


// =====================================================================================================================================================


//! Functions

// function sum(a, b) { // argument // declaration time
//     return a + b;
// }

// let ans = sum(5, 5); // parameter // calling time
// console.log(ans);

// =================================================================================================================================

//! Arrow function
//* 1. Syntax
// const sayHello = () => {
//     console.log("Hello");
// }

// sayHello();

//* 2. 'Arguments' keyword

// we can not use that in arrow fucntion
// const addNum = () => { // declaration time
//     console.log(arguments);
// }

//Insted we can use the spread operator

// const addNum = (...args) => { // declaration time
//     console.log(args);
// }

// addNum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

//* 3. Hoisting

//* in noraml fun, we can call the function before declaration
// sayHello()
// function sayHello() {
//     console.log("Hello");
// }

//* in arrow fun, we can not call the function before declaration
// sayHello()
// const sayHello = () => {
//     console.log("Hello");
// }//error : Uncaught ReferenceError: Cannot access 'sayHello' before initialization
//That is called hoisting

//* 4. 'this' keyword

// const obj = {
//     name: "Pratik",
//     age: 20,

//* this is a keyword which points to the object which is calling the function
//* That is work in the normal function beacuse this keyword access the obj which is calling the function
// sayName: function () {
//     console.log(this.name);
// }

//* In the Arrow function this is gives the undefined, beacuse arrow access the window object
// sayName: () => {
//     console.log(this.name);
// }
// }

// obj.sayName();

// =================================================================================================================================

//! Higher order function

//1. Callback function
//2. Higher order function

// function add(a, b, cb) {//
//     let result = a + b;
//     cb(result);
// }

// add(5, 5, (result) => console.log(result));//callback function

// =================================================================================================================================

//! Classes & Objects

// const obj = {
//     name: "Pratik",
//     age: 20

// }

// class ToyotaCar{

//     constructor(){
//         console.log("Car is created");
//     }

//     start(){
//         console.log("Car started");

//     }
//     stop(){
//         console.log("Car stopped");
//     }
// }

// let fortuner = new ToyotaCar();
// fortuner.start();
// fortuner.stop();

// Inheritance
// class Car{
//     constructor(){
//         console.log("Car is created");
//     }
//     start(){
//         console.log("Car started");
//     }
//     stop(){
//         console.log("Car stopped");
//     }
// }

// class ToyotaCar extends Car{
//     constructor(){
//         super(); // call the constructor of the parent class
//         console.log("Toyota car is created");
//     }
// }

// let fortuner = new ToyotaCar();
// fortuner.start();
// fortuner.stop();


