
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


