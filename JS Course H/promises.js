//! callback version

// function print(){
// console.log("3 seconds passed");
// }

// setTimeout(print, 3000);
// console.log("Done !");

//! Promise version

//  return an object of the promise class
// function setTimeoutPromisified(ms){
//     return new Promise((resolve) => setTimeout(resolve, ms));

//      this is return a object of the promise class
// }

// function callback(){
//     console.log("3 seconds passed");

// }

// setTimeoutPromisified(3000).then(callback); // this is syntactically clar then callback function

// function waitFor3S(resolve){ // resolve = main
//     setTimeout(resolve, 3000);
// }

// function main(){
//     console.log("main  is called");

// }

// waitFor3S(main) // call resolve function

// function waitFor3S(resolve){
//     setTimeout(resolve, 3000);
// }

// function setTimeoutPromisified(){
//     return new Promise(waitFor3S) // in this function  what ever the the first argument of that function when that called i what ever passe din .then  argument
// }

// function main(){
//     console.log("main  is called");

// }

// setTimeoutPromisified()
// .then(main);

// function random(resolve){ // resolve is also a function
//      resolve()
//     setTimeout(resolve,3000);

// }

// let p = new Promise(random); // supposed to return u somehting eventually
//  console.log(p);

// using the eventual value returned by the promise
// function callback() {
//     console.log("promise succeded");

// }
// p.then(callback)

// create the promisifed version of fs.readFile , fs.writeFile  , clean file

// const fs = require("fs");

// function read(resolve){
//     fs.readFile("a.txt","utf-8", function (err, data){
//         resolve(data);
//     })
// }
// function callback(contents){
//     console.log(contents);

// }

// const p = new Promise(read).then(callback)

//! console.log("------Top of file -----------"); // 1. goes to that

// function readTheFile (resolve){   // 5. goes to that
//     console.log("readFile called");   // 6. goes to that
//     setTimeout(function(){
//         console.log("callback based setTimeout complleted");  // 8. goes to that
//         resolve();  // 9. goes to that
//     },3000)

// }
// function setTimeoutPromisified(fileName){ // 3. goes to that
//     return new Promise(readTheFile);     // 4. goes to that
// }

// const p = setTimeoutPromisified(); // 2. goes to that

// function callback() {
//     console.log("timer is done");   // 10. goes to that
// }

// p.then(callback)

//! console.log("------Bottom of file -----------");    // 7. goes to that

// cretae an own promise class

// class Promise2 {
//   constructor(fn) {
//     const afterOne = () => {
//       this.resolve();
//     }

//     fn(afterOne);
//   }
//   then(callback) {
//     this.resolve = callback;
//   }
// }

// function readTheFile(resolve) {
//   console.log("readFile called");
//   setTimeout(function () {
//     console.log("callback based setTimeout complleted");
//     resolve();
//   }, 3000);
// }

// function setTimeoutPromisified() {
//   return new Promise2(readTheFile);
// }

// let p = setTimeoutPromisified();

// function callback() {
//   console.log("callback has been called");
// }
// p.then(callback);

// const p = new Promise(function(resolve){
//     let c=0;
//     for(let i=0; i < 10000; i++){
//         c++;
//     }

//      OR

//     Call the async function is mandantory
//     resolve();
// })
// .then(callback)

// function callback(){
//     console.log("hi there");

// }

// function setTimeoutPromisified(duration){
//     return new Promise(function (resolve){
//         setTimeout(resolve, duration);
//     })
// }

// **convert setTimeout => Promisified setTimeout

// setTimeoutPromisified(1000).then(callback)

// CALL BACK HELL

// setTimeout(function () {
//   console.log("hi");
//   setTimeout(function () {
//     console.log("hello");
//     setTimeout(function () {
//       console.log("hi there");
//     }, 5000);
//   }, 3000);
// }, 1000);

// sloution1: with promise chaining
// function setTimeoutPromisified(duration){
//     return new Promise(function (resolve){
//         setTimeout(resolve, duration);
//     })
// }

// setTimeoutPromisified(1000)
// .then(function () {
//     console.log("hi");
//     return setTimeoutPromisified(3000);
// })
// .then(function () {
//     console.log("hello");
//     return setTimeoutPromisified(5000);
// })
// .then(function () {
//     console.log("hi there");
// })

// Solution2 : with async / await

// function setTimeoutPromisified(duration){
//     return new Promise(function (resolve){
//         setTimeout(resolve, duration);
//     })
// }

// async function solve() {
//     await setTimeoutPromisified(1000);
//     console.log("hi");
//     await setTimeoutPromisified(3000);
//     console.log("hello");
//     await setTimeoutPromisified(5000);
//     console.log("hi there");
// }

// solve();

// error in prmoise function

// const fs = require("fs");
// function readTheFile() {
//   return new Promise(function (resolve, reject) {
//     fs.readFile("a.txt", "utf-8", function (err, data) {
//       if (err) {
//         reject("File not found");
//       } else {
//         resolve(data);
//       }
//     });
//   });
// }

// readTheFile()
//   .then(function (x) {
//     console.log("File has been read ==>" + x);
//   })
//   .catch(function (e) {
//     console.log(e);
//   });
