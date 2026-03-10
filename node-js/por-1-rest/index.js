const express = require("express");
const fs = require("fs");
let users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

//Middleware - Plugin

//What is MiddleWare?
// -> A function that runs between the request and the response
// -> In this we cna do any Process like velidation etc..

// “Middleware increases response time only if it performs heavy or blocking operations. Lightweight middleware has negligible performance impact.”
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    console.log("Middle ware 1");
    next();
})

app.use((req, res, next) => {
    console.log("Middle ware 2");
    // return res.end("Hey")
    next();
})

// ROUTES
// app.get("/users", (req, res) => {
//     const html = `
//     <ul>
//         ${users.map((user) => `<li>${user.first_name}</li>`).join('')}
//     </ul>
//     `
//     return res.send(html)
// })

app.get("/api/users", (req, res) => {

  //Header
  // Always add X to custom header
  res.setHeader("X-MyName" , "Pratik" ) // Custom Header
  return res.json(users);
});

app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  return res.json(user);
});

app.post("/api/users", (req, res) => {
  //  Create new user

  const body = req.body;
  // console.log(body);

  users.push({ ...body, id: users.length + 1 });
  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.json({ status: "success" });
  });
});

app.patch("/api/users/:id", (req, res) => {
  // TODO : edit user with id

  const id = Number(req.params.id);
  const body = req.body;

  users = users.map((user) => {
    if (user.id === id) {
      return { ...user, ...body };
    }
    return user;
  });

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.json({ status: "success" });
  });

  
});

app.delete("/api/users/:id", (req, res) => {
  //delete user with id

  const id = Number(req.params.id);
  const filteredUsers = users.filter((user) => user.id !== id);

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(filteredUsers), (err, data) => {
    users = filteredUsers;
    return res.json({ status: "success" });
  });

});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// REST APIs - JSon

// GET /users - List all users - HTML Documnet Render
// GET /api/users - List all users - for mobile app

// GET /api/users/1 - Get the user with id 1
// GET /api/users/2 - Get the user with id 2

// Dynamic Path Parameters
// GET /api/users/:id

// POST /api/users - Create a new user

// PATCH /api/users/1 - Update the user with id 1

// DELETE /api/users/1 - Delete the user with id 1


