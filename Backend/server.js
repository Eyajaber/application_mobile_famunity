const dotenv = require("dotenv");

dotenv.config();

const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const connection = require("./db.js");
const cors = require("cors");
const routeUser = require("./routes/Users.js");
const express = require("express");
const app = express();

app.use(express.json());
app.use(cors());

app.use("/user", routeUser);

connection();

const port = process.env.PORT || 5000;
app.listen(port, console.log(`Listening on port: ${port}`));
