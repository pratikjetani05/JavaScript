// console.log("Hello");
// js is dynamic language --> we can change the type and vslues as well



// variables 
// let x = "Pratik"
// console.log(x);
// console.log(typeof (x));

// ========================================================================

//Primitive types
// number , Boolean , undefined , null, symbol

// null
// let y = null;
// console.log(y);
// console.log(typeof (y));


// undefined
// let z;
// console.log(z);
// console.log(typeof (z));

// =========================================================================================

// Reference Type  - Objects, Arraays ,functions

// Objects
// let obj = {
//     name: "Pratik",
//     age: 20
// }
// console.log(obj);
// console.log(obj.name);
// console.log(typeof (obj));

// Arrays
// let arr = [1, 2, 3, 4, 5 , "Pratik" , "hello"];
// console.log(arr);
// console.log(arr[2]);
// console.log(arr[6]);
// console.log(typeof (arr));

// Functions 

// let fun = function () {
//     console.log("Hello");
// }
// fun();
// console.log(typeof (fun));
// ===================================================================================

// Hoisting this call 
// How Js Works ? 
// Execution Context - its environment where code is running
        // in that are two pahses 
        // 1 --> BEfore code run is called Memory Phase --> in that only memory are allocated to variables (Variable Environment )
        // 2 --> After code run is called code Phase (Thread of execution)

// Js is Synchromous single threaded language 
// Js is a light weight language


// var - it is a global variable  (avoid using var)
// let - it is a local variable
//  const - it is a constant variable
// const and let are block scoped

// var x = 10;
// let y = 20;
// const z = 30;
// console.log(x);
// console.log(y);
// console.log(z);

// functions deep 
// it is also called first class citizen

//store dunction in a variable 
// let fun = function () {
//     console.log("Hello");
// }
// fun();
// console.log(typeof (fun));

//direact create function
// function func() {
//     console.log("Hello");
// }
// func();
// console.log(typeof (fun));

// called function in function
// higher order function -- its a function which returns another function or it is a function which takes a function as an argument
// let sum = function (a, b) {
//     return a + b;
// }
// console.log(sum(10, 20));

// let diff = function (a, b) {
//     return a - b;
// }
// console.log(dif(20, 10));

// function operate(a, b, operation) {
//     return operation(a, b);
// }
// console.log(operate(20, 10, sum));
// console.log(operate(20, 10, diff));


// Arrow Function

// let sum = (a, b) => {
//     return a + b;
// }
// console.log(sum(10, 20));

// call back 

// function fetchData(callback){
//         setTimeout( () => {
//                 let data = "fetch data";
//                 callback(data , null);
//         } , 3000);

// }

// function handleData(data , error){
//         if(error){
//                 console.error(error);
                
//         }else{
//                 console.log(data);
                
//         }
// }

// fetchData(handleData)


//Promises - object 

// 3 states - Pending , fulfilled , rejcted

// function getData(){
//         return new Promise((resolve , reject) => {
//                 setTimeout( () => {
//                 resolve("fetch data");
                
//                 } , 3000);
//         })
// }

// getData()
//         .then(result => {
//                 console.log(result);
                
//         })
//         .catch(error => {
//                 console.error(error);
                
//         })