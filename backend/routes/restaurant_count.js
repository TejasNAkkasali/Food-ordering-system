const express = require("express");
const router = express.Router();
const Restaurant = require("../models/restaurant");

// Get total restaurant count
router.get("/count", async (req, res) => {
  try {
    const count = await Restaurant.countDocuments();

    res.status(200).json({
      success: true,
      count,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch the number of restaurants",
    });
  }
});

module.exports = router;