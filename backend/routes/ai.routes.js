const express = require("express");
const router = express.Router();
const aiController = require("../controllers/ai.controller");

// Test route
router.get("/test", (req, res) => {
  res.send("AI route working");
});

// Generate only
router.post("/generate-food-ai", aiController.generateFoodAI);

// Generate + Save
router.post(
  "/generate-food-ai/:foodId",
  (req, res, next) => {
    console.log("FOOD ID:", req.params.foodId);
    next();
  },
  aiController.generateAndSaveFoodAI
);

//analyzer
router.put("/admin/restaurants/:id/analyze",aiController.analyzerRestaurantReviews)
module.exports = router;