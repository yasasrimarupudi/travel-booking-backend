// src/routes/packageRoutes.js
const express = require("express");
const router = express.Router();
const packageController = require("../controllers/packageController");
const auth = require("../middleware/auth");

// Public routes
router.get("/", packageController.getAllPackages);
router.get("/:id", packageController.getPackageById);

// Protected routes
router.post("/", auth, packageController.createPackage);
router.post("/book", auth, packageController.bookPackage);
router.put("/:id", auth, packageController.updatePackage);
router.delete("/:id", auth, packageController.deletePackage);

module.exports = router;
