const express = require("express");

const { logIn, signUp, updateUser } = require("../controllers/User.js");

const router = express.Router();

router.post("/signup", signUp);

router.post("/login", logIn);

router.put("/updateUser", updateUser);

module.exports = router;
