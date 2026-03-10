# Node.js Notes

## What is Node.js?

Node.js is a runtime environment for executing JavaScript code outside of a web browser. It allows developers to build server-side applications using JavaScript. Key features include:

- **Event-driven**: Uses an event loop to handle asynchronous operations.
- **Non-blocking I/O**: Performs I/O operations without blocking the execution thread.
- **Cross-platform**: Runs on Windows, macOS, Linux, etc.
- **NPM (Node Package Manager)**: Comes with a package manager for installing libraries and tools.

Node.js is built on Chrome's V8 JavaScript engine and is ideal for building scalable network applications, APIs, and real-time applications like chat apps or streaming services.

## Simple Hello World Code with package.json Explanation

A basic "Hello World" program in Node.js is simple. Here's an example:

**hello.js** (existing file):

```javascript
console.log("hello world");
```

To run it, use the command: `node hello.js`

### package.json Explanation

The `package.json` file is a manifest file that contains metadata about the project, including dependencies, scripts, and configuration. Here's the existing `package.json`:

```json
{
  "name": "js",
  "version": "1.0.0",
  "description": "",
  "main": "hello.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "node hello.js"
  },
  "author": "pratik",
  "license": "ISC"
}
```

- **name**: The name of the project.
- **version**: Current version of the project.
- **description**: A brief description (empty here).
- **main**: The entry point file (hello.js).
- **scripts**: Custom commands, e.g., "start" runs `node hello.js`.
- **author**: Project author.
- **license**: Licensing information.

You can run `npm start` to execute the start script.

## Modules in Node.js

Modules allow you to organize code into reusable pieces. Node.js uses CommonJS by default.

### Built-in Modules

Node.js has built-in modules like `fs` (file system), `http`, `path`, etc.

Example: Using the `path` module:

```javascript
const path = require("path");
console.log(path.join(__dirname, "file.txt")); // Joins paths
```

### Creating Custom Modules

Create a module in a separate file and export functions.

**math.js** (example):

```javascript
function add(a, b) {
  return a + b;
}
module.exports = { add };
```

**app.js** (using the module):

```javascript
const math = require("./math");
console.log(math.add(2, 3)); // Outputs: 5
```

### ES6 Modules (with .mjs or "type": "module" in package.json)

```javascript
// math.mjs
export function add(a, b) {
  return a + b;
}

// app.mjs
import { add } from "./math.mjs";
console.log(add(2, 3));
```

## File Handling in Node.js

Node.js provides the `fs` module for file operations. It supports both synchronous and asynchronous methods.

### Reading a File

Asynchronous (recommended):

```javascript
const fs = require("fs");
fs.readFile("file.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

Synchronous:

```javascript
const data = fs.readFileSync("file.txt", "utf8");
console.log(data);
```

### Writing to a File

```javascript
fs.writeFile("file.txt", "Hello World!", (err) => {
  if (err) throw err;
  console.log("File written!");
});
```

### Appending to a File

```javascript
fs.appendFile("file.txt", "\nAppended text", (err) => {
  if (err) throw err;
  console.log("Text appended!");
});
```

## How Node.js Works

Node.js uses a single-threaded event loop to handle asynchronous operations. Key components:

- **Event Loop**: Manages the execution of code, delegates tasks to worker threads.
- **Libuv**: Handles I/O operations asynchronously using threads.
- **V8 Engine**: Executes JavaScript code.
- **Non-blocking I/O**: Operations like file reading or network requests don't block the main thread.

When a task is initiated (e.g., reading a file), it's handed off to Libuv, and the event loop continues. Once complete, a callback is executed.

Example flow:

1. Code runs in the event loop.
2. Asynchronous task is delegated.
3. Event loop continues.
4. Callback is queued when task finishes.

![nodejs ](./image.png "nodejs architecture")

- Blocking Oprations - (Synchrouns tasks) - return result in the variable also
- Non-Blocking Oprations - (Asynchrouns tasks) -  return result in the call back function

- Event Loop if that task is non-blocking oprations then they direct executes and return the response to client.
- If that opration is Blocking oprations then they goes Thread Pool for work and then return result and then they return the response to client.

- By default size of Thread Pool is == 4

- max size of dependents on you cpu core count

## Building an HTTP Server in Node.js

Use the built-in `http` module to create a simple server.

Example:

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello, World!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
```

Run with `node server.js`. Visit `http://localhost:3000` in a browser.

## Handling URLs in Node.js

- URL (Uniform Resource Locator)

In an HTTP server, use `req.url` to get the requested URL.

Example:

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Home Page");
  } else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("About Page");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page Not Found");
  }
});

server.listen(3000);
```

You can parse URLs using the `url` module for query parameters.

## HTTP Methods

HTTP methods define actions for resources. Common ones:

- **GET**: Retrieve data (e.g., fetch a page). 
      - when you want to get some data from the server.
- **POST**: Send data (e.g., submit a form). - when You want to send and mutate some data in server
- **PUT**: Update a resource.
- **PATCH**: Update a re  source.
- **DELETE**: Remove a resource.

In Node.js, check `req.method` in the server.

Example:

```javascript
const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
    res.end("GET request to home");
  } else if (req.method === "POST" && req.url === "/submit") {
    res.end("POST request to submit");
  } else {
    res.writeHead(405);
    res.end("Method Not Allowed");
  }
});
```


# Node.js & Express.js – REST API Complete Beginner Guide

---

## 1. Getting Started with Node.js and Express.js

### What is Node.js?
Node.js is a **JavaScript runtime** that allows you to run JavaScript **outside the browser**.  
It is built on **Chrome’s V8 engine** and is mainly used for building **fast and scalable server-side applications**.

**Key Features**
- Non-blocking (asynchronous)
- Event-driven
- Very fast
- Uses JavaScript everywhere (frontend + backend)

### What is Express.js?
Express.js is a **lightweight framework built on top of Node.js** that makes it easy to:
- Create servers
- Handle routes
- Build REST APIs

### Installing Node.js
Download and install from:


[https://nodejs.org](https://nodejs.org)

````

Check installation:
```bash
node -v
npm -v
````

### Creating First Express App

```bash
npm init -y
npm install express
```

```js
// index.js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello Express!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

Run:

```bash
node index.js
```

### Key Concepts:
- **Server Creation**: `express()` creates an Express application
- **Routes**: Define endpoints with HTTP methods (GET, POST, PUT, DELETE)
- **Request/Response**: `req` (incoming request) and `res` (outgoing response) objects
- **Listening**: `app.listen()` starts the server

- Routeing are easy and express in just a framework for the use clean code handle proper routeing. 
---

## 2. How Versioning Works in Node.js

### Node.js Versioning

Node.js follows **Semantic Versioning**:

```
MAJOR.MINOR.PATCH
```

Example:

```
v18.17.0
```

* **MAJOR** → Breaking changes
* **MINOR** → New features (backward compatible)
* **PATCH** → Bug fixes

### LTS Versions

* **LTS (Long Term Support)** → Recommended for production
* **Current** → Latest features, less stable

### Managing Versions

Use **nvm (Node Version Manager)**:

```bash
nvm install 18
nvm use 18
```

---

## 3. What is REST API?

### REST API

REST stands for **Representational State Transfer**.

A REST API allows **client and server to communicate using HTTP requests**.

### REST Principles

* Client–Server architecture
* Stateless
* Uses HTTP methods
* Uses resources (URLs)

### Example

```
GET /users
POST /users
GET /users/1
PUT /users/1
DELETE /users/1
```

---

## 4. Building REST APIs Using Node.js and Express.js

### Basic REST API Example

```js
const express = require("express");
const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Pratik" },
  { id: 2, name: "John" }
];

// GET
app.get("/users", (req, res) => {
  res.json(users);
});

// POST
app.post("/users", (req, res) => {
  users.push(req.body);
  res.status(201).json(req.body);
});

// PUT
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  users = users.map(u => u.id === id ? req.body : u);
  res.json(req.body);
});

// DELETE
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter(u => u.id !== id);
  res.send("User deleted");
});

app.listen(3000);
```

---

## 5. Introduction to Postman for REST API Server

### What is Postman?

Postman is a tool used to:

* Test APIs
* Send HTTP requests
* Check responses

### Common Uses

* GET data
* Send POST body
* Test headers
* Debug APIs

### Example

* Method: **POST**
* URL: `http://localhost:3000/users`
* Body (JSON):

```json
{
  "id": 3,
  "name": "Alex"
}
```

---

## 6. Express Middleware

### What is Middleware?

Middleware is a function that runs **between request and response**.

### Types of Middleware

1. Built-in
2. Custom
3. Third-party

### Example

```js
app.use((req, res, next) => {
  console.log("Request received");
  next();
});
```

### Built-in Middleware

```js
app.use(express.json());
```

### Third-party Middleware

```bash
npm install morgan
```

```js
const morgan = require("morgan");
app.use(morgan("dev"));
```

---

## 7. What are HTTP Headers in API?

### HTTP Headers

Headers are **key-value pairs** sent with requests and responses.

### Common Request Headers

* `Content-Type`
* `Authorization`
* `Accept`

### Common Response Headers

* `Content-Type`
* `Set-Cookie`
* `Cache-Control`

### Example

```js
res.set("Content-Type", "application/json");
```

---

## 8. HTTP Status Codes

### What are Status Codes?

Status codes indicate **result of an HTTP request**.

### Common Status Codes

#### 2xx – Success

* `200 OK`
* `201 Created`

#### 3xx – Redirection

* `301 Moved Permanently`

#### 4xx – Client Error

* `400 Bad Request`
* `401 Unauthorized`
* `403 Forbidden`
* `404 Not Found`

#### 5xx – Server Error

* `500 Internal Server Error`

### Example

```js
res.status(404).json({ message: "User not found" });
```

---

## Summary

* Node.js runs JavaScript on server
* Express simplifies server & API creation
* REST APIs use HTTP methods
* Middleware controls request flow
* Postman helps test APIs
* HTTP headers & status codes are essential

---



