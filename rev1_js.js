// console.log(a); // undefined

// var a = "hello"; // fucntion / gobal scope variable
// let a = "hello"; // block scope variable
// const a = "hello"; // block scope variable

// var a = 10
// a = 5;
// let a = 10
// a = 5;
// const a = 10
// a = 5;

// console.log(a);

// let a = null
// console.log(a);
// console.log(typeof(a)); // object
// let a ;
// console.log(a);
// console.log(typeof(a)); // undefined

// function abs () {
//     console.log("hello");

// }
// let ans = abs();
// console.log(typeof(abs)); // function

// let a= 5
// let b = 10

// console.log(a**b); // 5**10 = 5*5*5*5*5*5*5*5*5*5

// console.log(a++); // 5
// console.log(a); // 6
// console.log(++a); // 7
// console.log(a--); // 7
// console.log(a); // 6
// console.log(--a); // 5

// let a
// let b = 1

// if( a && b) {
//     console.log("true");
// }
// else {
//     console.log("false");
// }

// if( a || b) {
//     console.log("true");
// }
// else {
//     console.log("false");
// }

// if(!a) {
//     console.log("true");
// }
// else {
//     console.log("false");
// }

// if(a ?? b) {
//     console.log("true");
// }
// else {
//     console.log("false");
// }

// let str = "pratik"
// let last = "jetani"
// console.log(str.length);
// console.log(str[5]);
// console.log(typeof(str));

// console.log(`${str} ${last}`);

// let ans = str.toUpperCase();

// let ans  = str.toLowerCase();

//  let ans = str.trim();

// let ans = str.slice(0, 4);

// let ans = str.concat(last);

// let ans = str.replace("pratik", "Pratik Jetani");

// let ans = str.charAt(4);

// let ans = str.repeat(3);

// let ans = str.split(" ");
// let ans = str.split("");

// console.log(ans);

// const SName = ["Pratik", "Jhon", "Alex", "Sachin", "Rohit", "Dhoni"];
// const arr = [1, 2, 3, 8, 4, 5, 6, 7, 7];

// let ans = arr.length

// let ans = arr[5]

// arr[5] = "hello"

// let ans = arr

// let ans = arr.push(8);

// let ans = arr.pop();

// let ans = arr.unshift(0);

// let ans = arr.shift();

// let ans = arr.indexOf(7);

// let ans = SName.includes("Pratik");

// let ans = SName.concat(arr)

// let ans = arr.reverse();

// let ans = arr.sort();

// let ans = arr.find(num => num % 2 == 0);

// let ans = arr.findIndex(num => num % 2 == 0);

// let ans = arr.slice(2, 5);

// let ans = arr.splice(2, 5);

// let ans = arr.join("-");

// let ans = arr.some(num => num > 5);

// let ans = arr.every(num => num < 5);

// let ans = arr.forEach(element => {
//     console.log(element);

// });

// let ans = arr.map(num => num * 2);

// let ans = arr.filter(num => num % 2 == 0);

// let ans = arr.reduce((acc, num) => acc + num, 0);

// let ans = arr.fill(0, 2, 5);// (element, start index, end index)
// console.log(arr);

// console.log(ans);

// let count = 5;

// function addToCount( x  = count) {
//     count++;
//     return x
// }

// console.log(addToCount());
// console.log(addToCount());
// console.log(count);

// const nums = ['10', '10', '10']

// const result = nums.map(parseInt)
// console.log(result)

// let user = {
//     name: "Pratik",
//     age: 21
// }

// console.log(user.name);
// console.log(user["name"]);
// console.log(user);

// let user = {
//     name: "Pratik",
//     age: 21,
//     address : {
//         city: "Nashik",
//         state: "Maharashtra"
//     }
// }

// console.log(user);
// console.log(user.address.city);
// console.log(user.address.state);
// console.log(user["address"]["state"]);

// let user = [
//     {
//         name: "Pratik",
//         age: 21
//     },
//     {
//         name: "ali",
//         age: 21
//     }
// ]

// console.log(user);
// console.log(user[1].name);

// oops concepts
// callback function (promise, hell, async, await, fetch)

// oops concepts
// this is called procedural programming or functional programming
// const user = {
//     firstName: "Pratik",
//     lastName: "Jetani",
//     age: 20
// }

// function getAgeYear(age) {
//     return new Date().getFullYear() - age
// }

// console.log(getAgeYear(user.age));

// now we have to use oop
//encapsulation not fully encapsulated
// const user = {
//   firstName: "Pratik",
//   lastName: "Jetani",
//   age: 20,
//   getAgeYear: function () {
//     return new Date().getFullYear() - user.age;
//   },
// };

// console.log(user.getAgeYear());

// abstraction

// const user = {
//     firstName: "Pratik",
//     lastName: "Jetani",
//     age: 20
// }

// function getAgeYear(age) { // hides the complex logic
//     return new Date().getFullYear() - age
// }

// console.log(getAgeYear(user.age));

// Encapsulation Example
// class BankAccount {
//   #balance = 0; // private variable (Encapsulation)

//   deposit(amount) {
//     if (amount > 0) {
//       this.#balance += amount;
//     }
//   }

//   withdraw(amount) {
//     if (amount <= this.#balance) {
//       this.#balance -= amount;
//     } else {
//       console.log("Insufficient balance");
//     }
//   }

//   getBalance() {
//     return this.#balance; // controlled access
//   }
// }

// const acc = new BankAccount();
// acc.deposit(500);
// acc.withdraw(200);

// console.log(acc.getBalance()); // 300

// console.log(acc.#balance); // ❌ ERROR (cannot access private field)

//Abstraction Example (Car System)

// class Car {
//   start() {
//     this.#injectFuel();
//     this.#startEngine();
//     console.log("Car started!");
//   }

//    hidden methods → abstraction
//   #injectFuel() {
//     console.log("Fuel injected");
//   }

//   #startEngine() {
//     console.log("Engine started");
//   }
// }

// const myCar = new Car();
// myCar.start();

// myCar.#injectFuel(); // ❌ ERROR (hidden)

// Real-world Implementation Combined
// Example: Coffee Machine

// class CoffeeMachine {
//   #waterLevel = 100; // Encapsulation

//   makeCoffee() {     // Abstraction
//     this.#boilWater();
//     this.#mixCoffee();
//     console.log("Coffee is ready ☕");
//   }

//   #boilWater() {
//     console.log("Water boiled");
//   }

//   #mixCoffee() {
//     console.log("Coffee mixed");
//     this.#waterLevel -= 10;
//   }
// }

// const machine = new CoffeeMachine();
// machine.makeCoffee();

// machine.#waterLevel —> ❌ encapsulation prevents access

//Inheritance

// exmaple :- Employee → Developer Implementation

// class Employee {
//   constructor(name, salary) {
//     this.name = name;
//     this.salary = salary;
//   }

//   work() {
//     console.log(`${this.name} is working`);
//   }
// }

// class Developer extends Employee {
//   constructor(name, salary, language) {
//     super(name, salary);
//     this.language = language;
//   }

//   writeCode() {
//     console.log(`${this.name} is writing ${this.language} code`);
//   }
// }

// const dev = new Developer("Pratik", 50000, "JavaScript");

// dev.work(); // from Employee (inherited)
// dev.writeCode(); // from Developer (own method)

// technical example of inheritance
// Custom error classes --->
// UI component frameworks
// Middleware system
// Base database models
// Payment gateway architecture
// Game character systems
// File system handlers

// Error Handling System (Built-in Node.js/JS Inheritance)

// class AppError extends Error {
//   constructor(message, statusCode) {
//     super(message);
//     this.statusCode = statusCode;
//   }
// }

// class ValidationError extends AppError {
//   constructor(message) {
//     super(message, 400);
//   }
// }

// class AuthError extends AppError {
//   constructor(message) {
//     super(message, 401);
//   }
// }

// throw new ValidationError("Invalid email format");

// throw new AuthError("Unauthorized access");

// Payment Gateway Implementation (Strategy with Inheritance)
// Why used in real industry?
//     Same function name (pay)
//     Different implementations
//     Easy to switch payment providers
// class PaymentGateway {
//   pay(amount) {
//     throw new Error("Must implement pay()");
//   }
// }
// class Razorpay extends PaymentGateway {
//   pay(amount) {
//     console.log(`Paying ₹${amount} using Razorpay`);
//   }
// }

// class Stripe extends PaymentGateway {
//   pay(amount) {
//     console.log(`Paying ₹${amount} using Stripe`);
//   }
// }

// polymorphism
// 1. Strategy Pattern (Payment Gateways)
// ✔ Same method .pay()
// ✔ Different behavior depending on the object

// class Payment {
//   pay(amount) {}
// }

// class Razorpay extends Payment {
//   pay(amount) { console.log("Paying via Razorpay:", amount); }
// }

// class Stripe extends Payment {
//   pay(amount) { console.log("Paying via Stripe:", amount); }
// }

// function processPayment(gateway, amount) {
//   gateway.pay(amount);
// }

// processPayment(new Razorpay(), 500);
// processPayment(new Stripe(), 500);

//  Database Drivers
//  Example: Same method .connect() but different database classes.

// class DB {
//   connect() {}
// }

// class MySQL extends DB {
//   connect() {
//     console.log("Connected to MySQL");
//   }
// }

// class MongoDB extends DB {
//   connect() {
//     console.log("Connected to MongoDB");
//   }
// }

// factories function

// function createCircle (radius) {
//     return{
//         radius,
//         draw : function(){
//             console.log('draw');

//         }
//     }
// }

// let c  = createCircle(1)

// c.draw()

// constructor function

// function Circle(radius){
//     this.radius = radius
//     this.draw = function(){
//         console.log('draw');

//     }
// }

// let c = new Circle(1) // new keywoed create the empty object (like this :- {})
// c.draw()

// primitives are copied by value
// objects are copied by reference

// value vs reference

// let num = 10

// function inc(n){
//     n++
// }

// inc(num)
// console.log(num);

// let obj = {value : 10}

// function inc(obj){
//     obj.value++
// }

// inc(obj)
// console.log(obj);

// this keyword is basically point to the object which is calling the function

// callback function (promise, hell, async, await, fetch)

// call back function
// function print(){
//     console.log("pratik");

// }

// setTimeout(print, 1000)

// Promise -> it is an object that represents the eventual completion of async oprations and it resulting value
// -> handle async oprations more effenctively then traditional callback function
// such as api call, file I/O, timers

// let promise = new Promise((res, rej) => {
//     res();
//     rej();
// })

// three stages --> pending, fulfilled, rejected

// let promise = new Promise((res, rej) => {
//     setTimeout((id = 123)=> {
//         console.log("data :" ,id);
//         res("success")
//     }, 2000);
// })
// .then((result) => console.log(result))
// .catch((err) => console.log(err));

//callback hell -> its sitution where callbacks are nested within callbACKS many level deep
// -> this happen when perfomaing as async ope. like api calls,file reads, database oprations ...

// function getData(id, getNextId) {
//   setTimeout(() => {
//     console.log("data :", id);
//     if (getNextId) {
//       getNextId();
//     }
//   }, 2000);
// }

// getData(1, () => {
//   console.log("2.........");
//   getData(2, () => {
//     console.log("3...........");
//     getData(3, () => {
//       console.log("4.................");
//       getData(4);
//     });
//   });
// });

// promise chaning
// function getData(id) {
//   return new Promise((res, rej) => {
//     setTimeout(() => {
//       console.log("data :", id);
//       res("success");
//     }, 2000);
//   });
// }

// let promise = getData(1);

// promise
//   .then((result) => {
//     console.log(result);
//     return getData(2);
//   })
//   .then((result) => {
//     console.log(result);
//     return getData(3);
//   })
//   .then((result) => {
//     console.log(result);
//     return getData(4);
//   })
//   .then((result) => console.log(result))
//   .catch((err) => console.log(err));

// async await -> syntax in js -> provide a way to write aysnc code that look like sync code , making easier to read and maintain.

// function getData(id) {
//   return new Promise((res, rej) => {
//     setTimeout(() => {
//       console.log("data :", id);
//       res("success");
//     }, 2000);
//   });
// }

// async function main() {
//     const result = await getData(2)
//     console.log(result);
    
// }

// main()

// fetch api 

let url = "https://dogapi.dog/api/v2/groups";

const getData = async () => {
    let response = await fetch(url)
    let data = response.json()
    console.log(data);
    
}

getData()