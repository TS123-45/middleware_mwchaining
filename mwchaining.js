const express = require("express");
const app = express();

function logger(req, res, next) {
  console.log(`Request URL: ${req.url}`);
  next(); 
}
function auth(req, res, next) {
  if (req.query.token === "123") {
    next(); 
  }
  else {
    res.status(403).send("Forbidden");
  }
}
//this is route level mw so it only works for /about url
function mw1(req, res, next) {
  console.log("mw1");
  next();
}
function mw2(req, res, next) {
  console.log("mw2");
  next();
}

app.get("/", logger, auth, (req, res) => {
  res.send("Welcome, authenticated user!");
});
app.get("/contact", mw1, mw2, (req, res) => {
  res.send("this is contact page");
});

app.listen(3000, () => console.log("Server running on port 3000"));
