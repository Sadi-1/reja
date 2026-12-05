console.log("Server is running...");

const http = require("http");
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

let user;
fs.readFile("database/user.json", "utf-8", (err, data) => {
  if (err) {
    console.log("Error reading user data:", err);
  } else {
    user = JSON.parse(data);
  }
});

// app.get('/', (req, res) => {
//   res.send('Hello, World!');
// });

// app.listen(port, () => {
//   console.log(`Server is listening on http://localhost:${port}`);
// });

// 1 kirish code

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2 Session code

// 3 view engine code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 routing code
app.get("/", function (req, res) {
  res.end(`<h1>Hello World</h1>`);
});

app.get("/author", (req, res) => {
  res.render("author", { user: user });
});

app.get("/gift", (req, res) => {
  res.render(`gift`, {
    title: "Gift Page",
    message: "Welcome to the Gift Page!",
  });
});

app.get("/reja", (req, res) => {
  res.render("reja", {
    title: "Reja Page",
    message: "Welcome to the Reja Page!",
  });
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
