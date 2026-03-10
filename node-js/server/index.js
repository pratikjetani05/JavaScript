const http = require("http");
const fs = require("fs");
const url = require("url");
const express = require("express");

const app = express();

// console.log(http);

// const myServer = http.createServer((req, res) => {
//     console.log("New req rec.");
//     res.end("Hello Server")
// })

// const myServer = http.createServer((req, res) => {
//     const log = `${Date.now()}: New Req Received\n`;
//   fs.appendFile("log.txt", log, (err, data) => {
//     res.end("Hello Server");
//   });
// });

// myServer.listen(3001, () => {
//   console.log("Server running at port 3001");
// });

// -------------------------------------------------------------------------------------------

// const server = http.createServer((req, res) => {
//   if(req.url === "/favicon.ico") return res.end();
//   const log = `${Date.now()}: ${req.url} New Req Received\n`;

//   const myurl = url.parse(req.url);
//   console.log(myurl);

//   fs.appendFile('log.txt', log, (err, data)=> {
//     switch (req.url){
//       case '/':
//         res.end("Home Page");
//         break;

//       case '/about':
//         res.end("I am Pratik");
//         break;

//       default:
//         res.end("404 Not found")
//     }
//   })
// })

// server.listen(3001, () =>{
//   console.log("server running on port: 3001");
// })

// -----------------------------------------------------------------------------------------------------

// using express the handlers


// app.get('/', (req, res) => {
//     return res.send("Home Page")
// })

// app.get('/about', (req, res) => {
//     return res.send("I am Pratik")
// })

// const server = http.createServer(app);

// server.listen(3001, () =>{
//   console.log("server running on port: 3001");
// })

// app.listen(3001, () => {
//     console.log("server running on port: 3001");
// })

// Rest apis

