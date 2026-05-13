const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// AUTH
router.post("/register", authController.signup);   // ✅ better naming
router.post("/login", authController.login);
router.post("/forgotPassword", authController.forgotPassword); // ✅ FIXED spelling
router.patch("/resetPassword/:token", authController.resetPassword);

// USER
router.get("/logout", authController.logout);
router.get("/me", authController.protect, authController.getUserProfile);
router.put("/password/update", authController.protect, authController.updatePassword);
router.put("/me/update", authController.protect, authController.updateProfile);

module.exports = router;