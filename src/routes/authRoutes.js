const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { validateRequest, registerValidation, loginValidation } = require("../middleware/validation");

// Register new user
router.post("/register", validateRequest(registerValidation), authController.register);

// Login user
router.post("/login", validateRequest(loginValidation), authController.login);

module.exports = router;
