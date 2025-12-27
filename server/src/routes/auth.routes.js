const express = require("express");
const router = express.Router();

// make sure file name & function name match
const { signupSuperAdmin, login } = require("../controllers/auth.controller");

// SIGN UP
router.post("/signup", signupSuperAdmin);

// LOGIN
router.post("/login", login);

module.exports = router;
