// function sum(a,b) {
//     return a+b;
// }

// let ans = sum(5,"hello")
// console.log(ans);

// function canVote(age) {
//     if(age > 18) {
//         console.log("You can vote");
//     }
//     else {
//         console.log("You can't vote");
//     }
// }

// let ans = canVote(15)
// console.log(ans);

// let user = {
//     name: "John",
//     age: 25,
//     isAdmin: true
// }

// function greetUser(user) {
//     console.log(`Hello ${user.name} your age is ${user.age}`);
// }

// greetUser(user);

// function sum(n){
//     let ans = 0;
//     for (let i=0; i <= n ; i++){
//         ans = ans + i

//     }
//     return ans;
// }

// const ans = sum(5);
// console.log(ans);

// synchronously approunch but we don't know how long it will take

// const fs = require("fs");

// const contents = fs.readFileSync("a.txt", "utf-8");
// console.log(contents);
// const contents2 = fs.readFileSync("b.txt", "utf-8");
// console.log(contents2);

// asynchronous approunch in this we have do all task ai same time

// const fs = require("fs");

// fs.readFile("a.txt", "utf-8", function (err, contents) {
//   console.log(contents);
// });
// fs.readFile("b.txt", "utf-8", function (err, contents) {
//   console.log(contents);
// });

// functional arguments

// function sum (a,b) {
//     return a+b;
// }
// function sub (a,b) {
//     return a-b;
// }

// function doOpration (a,b, op){ // op is a function
//     return op(a,b);
// }

// const ans = doOpration(5,6,sub);
// console.log(ans);

//example 1 of callback

// const fs = require("fs");

// function print(err, contents) {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(contents);
//   }
// }

// fs.readFile("a.txt", "utf-8", print); // async approunch

// console.log("Done !"); // this is print first beacuse there is not time take to print

//example 2 of callback

// console.log("Hi !");  // first this will print
 
// function timer() {
//   console.log("Timer function started");  // third this will print after 3 seconds
// }

// setTimeout(timer, 1000);

// console.log("Done !");  // second this will print

// let c = 0;
// for (let i = 0; i < 1000000000; i++) {
//   c = c+1;
// }

// console.log(c);

// console.log("Expensive opration");


// console.log('' || 'hello');
// console.log('' || '');
// console.log(0 || 'hello');
// console.log('false' || 'hello');
// console.log(null || 'hello');
// console.log(undefined || 'hello');

