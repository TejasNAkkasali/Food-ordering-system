const express = require("express");
const router = express.Router({ mergeParams: true });

const {
  getAllRestaurants,
  createRestaurant,
  getRestaurant,
  deleteRestaurant,
} = require("../controllers/restaurantController");

const menuRoutes = require("./menu");

// ================= MAIN ROUTES =================

// GET all restaurants + CREATE restaurant
router
  .route("/")
  .get(getAllRestaurants)
  .post(createRestaurant);

// GET single restaurant + DELETE
router
  .route("/:storeId")
  .get(getRestaurant)
  .delete(deleteRestaurant);

// Nested menu routes
router.use("/:storeId/menus", menuRoutes);

module.exports = router;