// ! Arrays in js
// * Arrays are collection  of data/items
// * In Arrays is heterogeneous , beacause we can store different type of data in one array
// * Homogenous means we can store only one type of data in one array

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// console.log(arr.length);
// console.log(arr[5]);

// arr[5] = "hello";
// console.log(arr[5]);
// console.log(arr);

// ! Some Operations/methods on ararys

// const arr = [1, 2, 3, 4, 5, 6, 7, 7];
// const SName = ["Pratik", "Jhon", "Alex", "Sachin", "Rohit", "Dhoni"];

// SName.push("Kohli");// it will add the element at the end

// SName.pop(); // it will remove the last element

// SName.unshift("Pratik"); // it will add the element at the start

// SName.shift(); // it will remove the first element

// console.log(SName.indexOf("Alex"));// ie index of the element

// SName.concat("Pratik", "Jhon", "Alex", "Sachin", "Rohit", "Dhoni"); // it will add the element at the end

// SName.includes("Pratik"); // it will return true or false

// SName.reverse(); // it will reverse the array

// SName.sort(); // it will sort the array

// let ans = arr.find(num => num > 5); // find particular element in array

// let ans = arr.findIndex(num => num == 5); // find particular index in array

// let ans = arr.slice(2, 5); // slice particular element in array,it gives the new array

// let ans = arr.splice(2, 5); // splice particular element in array means it will remove the element form the original array // start index , how many element you want to remove

// let ans = Array.splice(2, 0, "Pratik");

// let ans = arr.join("-"); // join particular element in array

//* The .some() method tests whether at least one element in the array passes the condition provided by the callback function.
//* It returns true if any element satisfies the condition, otherwise it returns false
// let ans = arr.some(num => num > 15); // it will return true or false

//* The .every() method tests whether all elements in the array pass the condition provided by the callback function.
//* It returns true only if every element satisfies the condition, otherwise it returns false.
// let ans = arr.every(num => num < 15); // it will return true or false

// * forEach is used to iterate the array
// * forEach is not use for the modification
// SName.forEach(function (element) { // it will iterate the array
//     console.log(element);
// })

// * map is used to iterate the array, it give the output in new array
// * If you want to modify the array then use map
// SName.map(function (element) { // it will iterate the array
//     console.log(element);
// })

// let ans = arr.filter(num => num % 2 == 0); // filter particular element in array

// let ans = arr.map(num => num % 2 == 0); // map particular element in array

// let ans = arr.reduce((acc, num) => acc + num, 0); // reduce particular element in array

// console.log(ans);

// console.log(arr);

// console.log(SName);

// =================================================================================================================================
//! Dom
//* It is a programming interface provided by the browser that allows JavaScript to interact with and manipulate the HTML and CSS of a web page.
//* The DOM is like a tree structure that represents all the elements (tags) of your webpage.
//* JavaScript can use this structure to read, add, change, or delete elements and content on the page.
// / Document
//  └── html
//      └── body
//          ├── h1
//          │   └── "Hello"
//          └── p
//              └── "Welcome!"

// ===========================================================================================================================================

//! Dom Manipulation (Document object model)
//* DOM Manipulation in JavaScript refers to using JavaScript to interact with and change the content, structure, and style of a web page dynamically.

// document.getElementById("myId")         // Returns the element with the ID
// document.getElementsByClassName("myClass") // Returns an HTMLCollection
// document.getElementsByTagName("div")    // Returns all <div> elements

// document.querySelector(".myClass")      // Returns the first element matching the selector
// document.querySelectorAll("p")          // Returns all matching elements as a NodeList
// document.createElement("div")          // Creates a new <div> element
// document.createTextNode("Hello")        // Creates a new text node
// document.body.appendChild(newElement)   // Adds a new element to the body
// document.body.removeChild(element)      // Removes an element from the body

// Dom Properties
// tagName -> returns the tag name of the element
// className -> returns the class name of the element
// innerHTML -> returns the palin text or  HTML content of the element
// innerText -> returns the visible text content of the element
// textContent -> returns the text content of the element even for hidden elements
// value -> returns the value of the element

// attributes
// getAttribute -> returns the value of the attribute
// setAttribute -> sets the value of the attribute

//style
// node.style -> returns the style object of the element

//Insert Elements
// let ele = document.createElement("div")
// Node.append(ele) => inserts the element at the end of the node
// Node.prepend(ele) => inserts the element at the beginning of the node
// Node.before(ele) => inserts the element before the node
// Node.after(ele) => inserts the element after the node
//Delete Elements
// Node.remove() => removes the element from the node

// ======================================================================================================================================

//! Events in js

// chnage in the state of an object is knoown as an event
// Events are fired to notify code of "interesting chnges " that may affect code execuation

// Event Types
// 1. Mouse Events - click, mousemove, mouseout, mouseover
// 2. Keyboard Events - keydown, keypress, keyup
// 3. Focus Events - focus, blur
// 4. Form Events - submit, change, reset

// btn.click = () => {
//     console.log("clicked");

// }

// Event Object - it is a special object that has details about the event
// all envents handlers have acces to the envent object's properties and methods

// 1. target - returns the element that triggered the event
// 2. preventDefault() - prevents the default behavior of the event
// 3. stopPropagation() - stops the event from bubbling up the DOM tree

// btn.click = (e) =>{
//     console.log(e.target);
//     e.preventDefault();
//     e.stopPropagation();
// }

// Event Listeners
// 1. addEventListener - adds an event listener to an element
// 2. removeEventListener - removes an event listener from an element

// btn.addEventListener("click", (e) => {
//     console.log(e.target);
// })

// btn.removeEventListener("click", (e) => {
//     console.log(e.target);
// })

// ========================================================================================================================================================

//! Sync in js

//* ==> Synchronous Code

// it means the code runs in particular sequence of instrtuction given in the program
// each instruction is executed one after another

//* ==> Asynchronous Code
// due to sync prog. some times imp instructions get blocked due to some previous instrunction, which cuses a delay in the  UI.
// Asnc code execution allows to execuatr next instruction immediately and doesn't block the folw.

// setTimeout(() => {
//     console.log("hello");
// }, 1000);

// console.log("hi");

// =========================================================================================================================================

//* Callback function
// a function which is passed as an argument to another function is called a callback function.

// function print(){
//     console.log("3 seconds passed");
// }

// setTimeout(print, 3000);
// console.log("Done !");

// =========================================================================================================================================

//* Callback Hell
// callback hell is a pattern where multiple nested callbacks are used to handle asynchronous operations in a complex application.

// function getData(dataId, getNextdata) {
//   setTimeout(() => {
//     console.log("data = ", dataId);
//     if (getNextdata) {
//       getNextdata();
//     }
//   }, 2000);
// }

// this is complext call back hell
// getData(1, () => {
//   console.log("getting data2...");
//   getData(2, () => {
//     console.log("getting data3...");
//     getData(3, () => {
//       console.log("getting data4...");
//       getData(4);
//     });
//   });
// });

// =========================================================================================================================================

//! Promises
// Promises is for "eventual " completion of task
// it is an  object in js
// solution of thr callback hell

//* ==> syntax

// let promise = new Promise((resolve, reject) => {
//     resolve();
//     reject();
// });

// three state of a promise
// 1. pending
// 2. resolved (fulfilled)
// 3. rejected

//*resolve & reject are callbacks provided by JS

// A JavaScript Promise object can be:

// Pending : the result is undefined
// Resolved : the result is a value (fulfilled)         resolve( result )
// Rejected : the result is an error object              reject( error )

// *Promise has state (pending, fulfilled) & some
// result (result for resolve & error for reject).

// let promise = getData(123)

// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data = ", dataId);
//             resolve("success");
//         }, 5000);
//     });
// }

// promise.then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// OR

// let promise = new Promise((resolve, reject) => {
//     setTimeout((dataId = 123) => {
//         console.log("data = ", dataId);
//         if(dataId) resolve("success");
//         else reject("error");
//     }, 5000);
// })
// .then((result) => console.log(result))
// .catch((error) => console.log(error))

// OR

// let promise = new Promise((res, rej) => {
//     setTimeout(() => {
//         console.log("Hello Pratik");
//         res("success");
//         rej("error");

//     },2000)
// })
// .then((result) => console.log(result))
// .catch((error) => console.log(error))

// ======================================================================================

//* Promise Chaining

// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data = ", dataId);
//             resolve("success");
//         }, 5000);
//     });
// }

// let promise = getData(123)

// promise
//     .then((result) => {
//         console.log(result);
//         return getData(456);
//     })
//     .then((result) => {
//         console.log(result);
//         return getData(789);
//     })
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

//========================================================================================================================================
//! Async Await
// async fucntion always returns a promise

//* syntax
// async function myFunc(){...}

// await pauses the execution of its surrounding async function until the promise is setteled.

// function api(){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data ");
//             resolve("success");
//         }, 5000);
//     });
// }

// async function main(){
//     const result = await api();
//     console.log(result);
// }

// console.log(main());

// ==============================

// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data = ", dataId);
//             resolve("success");
//         }, 2000);
//     });
// }

// async function main(){
//      await getData(123);
//      await getData(23);
//      await getData(3);
// }

// console.log(main());

// ========================================================================================================================================

//! IIFE - Immediately Invoked Function Expression
//it is function that is called immediately after it is defined

// (function(){
//     console.log("Hello");
// })();

// (async() => {
//     console.log("Hello");
// })();

// ========================================================================================================================================

//! Fetch API (API - Application Programming Interface)
// the fetch api provides an interface for fetching (sending/receiving) resources.
//it uses Requests and Response objects
// the fetch() method is used to fetch a resource (data).

//* syntax
// let promise = fetch(URL, [Options])

// let url = "https://dogapi.dog/api/v2/groups";

// const getData = async () => {
//     let response = await fetch(url);
//     console.log(response); //JSON format
//     let data = await response.json();
//     console.log(data);
// }

// getData();

//in the fetch api we have done only the GET request means we can Only get the data from the server not change the data or send the data

//* Terms

//* AJAX - Asynchronous JavaScript and XML
//* JSON - JavaScript Object Notation

//* json() method :- retruns a second promise that resolves with the result of paesing the response body text ad JSOn(input is json, output is JS object)

//* Requests & Response

//* HTTP verbs
// 1. GET
// 2. POST
// 3. PUT
// 4. DELETE

//* HTTP Response Status code

// 1. 200 - OK
// 2. 201 - Created
// 3. 400 - Bad request
// 4. 404 - Not Found

//! Closures

// function main(){
//     const name = "Pratik jetani";

//     //? this is function is called closure
//     function inner (){
//         console.log(name);

//     }
//     inner();
// }

// main();

//example

// function adder(num) {
//   function add(b) {
//     console.log(num + b);
//   }
//   return add;
// }

// const add5 = adder(5);
// add5(10);

//! Currying in js

//* Currying is a technique in functional programming where a function is returned as the output of another function.
//* example 1
// function add(a){
//     return function(b){
//         return function(c){
//             return a+b+c;
//         }
//     }
// }

// let ans = add(1)(2)(3);
// console.log(ans);

//* OR

// const add = (a) => (b) => (c) => a + b + c;
// let ans = add(1)(2)(3);
// console.log(ans);

//* example 2

// function sendEmail(to) {
//   return function (subject) {
//     return function (body) {
//       console.log(
//         `Sending email to ${to} with subject ${subject} and body ${body}`
//       );
//     };
//   };
// }

// let step1 = sendEmail("0x7dP@example.com");
// let step2 = step1("Regarding to messages");
// step2("Hello, How are you?, Pratik" )

//* OR

// const sendEmail = (to) => (subject) => (body) =>
//   console.log(
//     `Sending email to ${to} with subject ${subject} and body ${body}`
//   );
// sendEmail("0x7dP@example.com")("Regarding to messages")(
//   "Hello, How are you?, Pratik"
// );

//! Composition
//* Composition is a technique in functional programming where a function is returned as the output of another function.

// function compose (...fns){
//     return function(...values){
//         return fns.reduceRight((acc,fn) => fn(acc),values[0]);
//     }
// }

//! Iterators

// for (const val of [1, 2, 3, 4, 5]) {
//     console.log(val);
// }

//*  => Own Interator

// function makeInterator(start=0, end=Infinity, step=1){
//     let nextStart = start;
//     let iterationCount  = 0;
//     return {
//         next() {
//             let Result;
//             if(iterationCount < end){
//                 Result =  {value: nextStart , done: false};
//                 nextStart += step;
//                 iterationCount++;
//                 return Result;
//             }
//                 return {value:iterationCount , done: true};

//         }
//     }
// }

// const myInterator = makeInterator(1, 10, 1);
// let result = myInterator.next();

// while(!result.done){
//     console.log(result.value);
//     result = myInterator.next();
// }

//
//!  Yield Keyword
//* if we have use the yield keyword then it will become a generator function

//! Generator
// function* count(){
//     yield 2;
//     yield 4;
//     yield 6;
// }

// const even  = count();

// for( const val of even){
//     console.log(val);
// }

// function* makeInterator(start, end, step=1){
//     for(let i=start; i <= end; i+= step){
//         yield i;
//     }
// }

// const one = makeInterator(1, 10, 2);
// for (const val of one) {
//     console.log(val);
// }

//! Promise vs async await

const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Resolved");
  }, 5000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Resolved");
  }, 3000);
});


// function getData() {
//     console.log("HEllo World");
// //  JS Engine will not wait for the promise to resolved
//   p.then((data) => console.log(data));

//   console.log("done!");
// }

// getData();

// async function handlePromise() {
//     console.log("HEllo World");
    
//   //JS Engine will wait for the promise to resolved
//   const val = await p;
//   console.log(val);
//   console.log("done!");
  
//   const val2 = await p2;
//   console.log(val2);
//   console.log("done!");

  
// }

// console.log("start of function");

// handlePromise();

// console.log("outer of function");

// const API_URL = "https://api.github.com/users/pratikjetani05"

// async function handlePromise(){
//     const response = await fetch(API_URL)
//     
//     const data  = await response.json()
//     console.log(data);
    
// }

// handlePromise()

// In async await if we want to use error handling then we can use try catch block