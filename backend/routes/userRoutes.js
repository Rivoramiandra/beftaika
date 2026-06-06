const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// 🔐 REGISTER
router.post("/register", userController.registerUser);

// 🔐 LOGIN (AJOUTÉ)
router.post("/login", userController.loginUser);

module.exports = router;