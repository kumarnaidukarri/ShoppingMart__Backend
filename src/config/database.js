// mongoose library
const mongoose = require("mongoose");

// DB connection method
const connectDB = async () => {
  // URL can be used local db server url or mongodb atlas server url
  await mongoose.connect(
    "mongodb+srv://kumar:12345@cluster0.qaea0ag.mongodb.net/shoppingMart"
  );
};

module.exports = { connectDB };
