const mongoose = require("mongoose");
const dotenv = require("dotenv");

function connect() {
  mongoose.set("strictQuery", false);
  const connectionParams = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  };
  try {
    mongoose.connect(
      "mongodb+srv://asma:1191315700@cluster0.azb2hq4.mongodb.net/?retryWrites=true&w=majority",
      connectionParams
    );
    console.log("Connected to database successfully");
  } catch (error) {
    console.log(error);
    console.log("Could not connect database!");
  }
}

module.exports = connect;
