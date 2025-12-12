const express = require("express");
const mysql = require("mysql2/promise");
const bodyParser = require("body-parser");
const app = express();

const port = 3000;

const { createConnection } = require("./database/database");
const { getUserData, insertIntoUserDatabase } = require("./database/services");

app.set("view engine", "ejs");

app.use(express.static("public"));

app.use(bodyParser.urlencoded());

app.use(bodyParser.json());

app.get("/", async (req, res) => {
  const connection = await createConnection();

  const results = await getUserData(connection);

  res.render("index");
});

app.get("/registerUser", (req, res) => {
  res.render("registerUser");
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.post("/registerUser", async (req, res) => {
  const connection = await createConnection();
  const input = req.body;
  await insertIntoUserDatabase(
    connection,
    input.first_name,
    input.last_name,
    input.email,
    input.password,
  );
  res.redirect("/registerUser");
});

app.get("/signin", (req, res) => {
  res.render("signin");
});

app.post("/signin", async (req, res) => {
  const connection = await createConnection();
  const userData = req.body;
  const dbUserInfo = await getUserData(connection, userData.email);
  console.log(dbUserInfo[0].email);
  console.log(dbUserInfo[0].password);

  if (
    !dbUserInfo[0].email === "hello@hello.no" &&
    !dbUserInfo[0].password === "Kappa123"
  ) {
    res.redirect("/signIn");
  }

  if (
    !dbUserInfo[0].email === "Olanormann@gmail.com" &&
    !dbUserInfo[0].password === "Kappa123"
  ) {
    res.redirect("/signIn");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
