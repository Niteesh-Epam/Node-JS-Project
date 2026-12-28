const express = require("express");

const authenticate = require("./utils/authentication");
// Create an instance of the Express application.
// basically we are creating an instance of express application
// we are creating a new server using express framework

const app = express();

app.use("/hello", authenticate);

app.get("/hello", (req, res) => {
  res.send("Hello World");
});

app.listen(7777, () => {
  console.log("Server is running on port 7777");
});
