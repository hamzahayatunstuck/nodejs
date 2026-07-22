const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET } = require("../middleware/auth");
const validate = require("../middleware/validate");
const { registerValidator, loginValidator } = require("../validators/authValidators");
const { registerUser, loginUser } = require("../Controllers/userController");
const router = express.Router();

// Turns a Mongoose ValidationError / duplicate-key error into a clean 400
// response, falling back to a 500 for anything unexpected.


router.post("/register", registerValidator, registerUser);
router.post("/login", loginValidator,loginUser );

module.exports = router;
