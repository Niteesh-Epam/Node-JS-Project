const { Client } = require("pg");

const express = require("express");

const app = express();
app.use(express.json());

const con = new Client({
  host: "localhost",
  user: "postgres",
  port: 5432,
  password: "Niteesh@12345",
  database: "NodeJsPractice",
});

// on onnecting it is returning a promise so we can use then and catch to handle the connection result

con
  .connect()
  .then(() => console.log("Connected to PostgreSQL database"))
  .catch((err) => console.error("Connection error", err.stack));

app.post("/PostData", async (req, res) => {
  const { name, id } = req.body;
  debugger;
  try {
    const query = "INSERT INTO practicetable (name, id) VALUES ($1, $2)";
    await con.query(query, [name, id], (err, result) => {
      if (err) {
        console.error("Error inserting data:", err);
        res.status(500).send("Internal Server Error");
      } else {
        res.status(201).send("Data inserted successfully");
      }
    });
  } catch (error) {
    console.error("Error inserting data:", error);
    res.status(500).send("Internal Server Error");
  }
});

app.get("/GetData", (req, res, next) => {
  const query = "SELECT * FROM practicetable";
  con.query(query, (err, result) => {
    if (err) {
      console.error("Error retrieving data:", err);
      res.status(500).send("Internal Server Error");
    } else {
      res.status(200).send(result.rows);
    }
  });
});

app.get("/GetData/:id", (req, res, next) => {
  const id = req.params.id;
  const query = "SELECT * FROM practicetable where id = $1";
  con.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error retrieving data:", err);
      res.status(500).send("Internal Server Error");
    } else {
      res.status(200).send(result.rows);
    }
  });
});

app.use("/hello", (req, res, next) => {
  res.send("Hello, World!");
});
app.listen(3000, () => console.log("Server is running on port 3000"));
