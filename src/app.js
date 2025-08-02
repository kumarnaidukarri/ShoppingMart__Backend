const express = require("express");
const app = express();

const { connectDB } = require("./config/database.js");
const customerModel = require("./models/customer.js");

app.use(express.json()); // middleware converts JSON data into Javascript object

connectDB()
  .then(() => {
    console.log("Database connection Success ...");
    // Listening for API client requests only after DB connection,
    app.listen(3000, function () {
      console.log("Server listening on port 3000 ...");
    });
  })
  .catch((err) => {
    console.error("Database connection Failed...", err.message);
  });
