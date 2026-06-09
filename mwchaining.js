const express = require("express");
const app = express();

function logger(req, res, next) {
  console.log(`Request URL: ${req.url}`);
  next();
}
function auth(req, res, next) {
  if (req.query.token === "123") { // http://localhost:3000/?token=123
    next(); // this line calls the route handler (req, res) =>{...} present in 26th line
  } else {
    res.status(403).send("Forbidden");
  }
}
//this is route level mw so it only works for /contact url
function mw1(req, res, next) {
  console.log("mw1");
  next();
}
function mw2(req, res, next) {
  console.log("mw2");
  next(); // this line calls the route handler (req, res) =>{...} present in 29th line
}

app.get("/", logger, auth, (req, res) => {
  res.send("Welcome, authenticated user!");
});
app.get("/contact", mw1, mw2, (req, res) => {
  res.send("this is contact page");
});

app.listen(3000, () => console.log("Server running on port 3000"));
