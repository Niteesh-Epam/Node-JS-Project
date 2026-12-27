const express = require("express");
// Create an instance of the Express application.
// basically we are creating an instance of express application
// we are creating a new server using express framework

const app = express();

console.log(app, "app");
// function inside use is called as request handler function,
// the first params is the route
app.use("/", (req, res, next) => {
  res.send("hello from  the server!");
});
// server is listening on port 3000
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
