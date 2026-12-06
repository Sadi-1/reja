console.log("Server is running...");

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

// MongoDb connection code
const db = require("./server").db("reja"); // Use the database name you want

// 1 kirish code

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2 Session code
// 3 view engine code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 routing code

app.post("/create-item"),
  (req, res) => {
    console.log("user entred /create-item");
    const new_reja = req.body.reja;
    db.collection("plans").insertOne({ reja: new_reja }, (err, result) => {
      if (err) {
        console.log(err);
        res.end("Error inserting new plan into the database");
      } else {
        console.log("New plan inserted:");
      }
    });
  };

app.get("/", function (req, res) {
  console.log("user entered /");
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("Error fetching plans from the database");
      } else {
        console.log(data);
        res.render("reja", { items: data });
      }
    });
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
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("Error fetching plans");
      } else {
        res.render("reja", { items: data });
      }
    });
});

module.exports = app;
