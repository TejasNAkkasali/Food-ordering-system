const express = require("express");
const router = express.Router();

const {
  getSingleOrder,
  myOrders,
  newOrder,

} = require("../controllers/orderController");

const authController = require("../controllers/authController");

router.route("/new").post(authController.protect, newOrder);

// IMPORTANT: /me/myOrders MUST come before /:id
router.route("/").get(authController.protect, myOrders);
router.route("/me/myOrders").get(authController.protect, myOrders);
router.route("/:id").get(authController.protect, getSingleOrder);

module.exports = router;
