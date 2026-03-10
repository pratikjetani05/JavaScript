const fs = require("fs");

// console.log(fs);

//synchronous file
// fs.writeFileSync("text.txt", "Hey there");

// Async file
// fs.writeFile("text.txt", "Hello world", (err) => {})

// const data = fs.readFileSync("text.txt", "utf-8");
// console.log(data);

// fs.readFile("./text.txt", "utf-8", (err, data) => {
//   if (err) throw  err;
//   console.log(data);
// });

// fs.appendFile("text.txt", "\nAppended text", (err) => {
//   if (err) throw err;
//   console.log("Text appended!");
// });

// Blocking... Sync...

// console.log('1');

// const result = fs.readFileSync("text.txt", "utf-8");
// console.log(result);

// console.log('2');

// Non-blocking... Async..

// Blocking... Sync...

// console.log("1");

// fs.readFile("text.txt", "utf-8", (err, result) => {
//   console.log(result);
// });

// console.log("2");

// By default size of Thread Pool is == 4

// max size of dependents on you cpu core count

// const os = require('os')

// console.log(os.cpus().length);

