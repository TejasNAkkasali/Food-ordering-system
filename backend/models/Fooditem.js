const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter FoodItem name"],
    trim: true,
    maxLength: [100, "FoodItem name cannot exceed 100 characters "],
  },
  price: {
    type: Number,
    required: [true, "Please enter FoodItem price"],
    default: 0.0,
  },
  description: {
    type: String,
    required: [true, "Please enter FoodItem description"],
  },
  category: {
    type: String,
    default: "Veg",
  },
  spiceLevel: {
    type: String,
    enum: ["Mild", "Medium", "Spicy", "Extra Spicy"],
    default: "Medium",
  },
  ratings: {
    type: Number,
    default: 0,
  },
  //images are array of an object and each object contains two things, 1. id of that img and 2. url of that img.
  images: [
    {
      public_id: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
  ],
  menu: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Menu",
  },
  stock: {
    type: Number,
    required: [true, "Please enter foodItem stock"],
    maxLength: [5, "foodItems can't exceed 5 characters"],
    default: 0,
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Restaurant",
  },
  numOfReviews: {
    type: Number,
    default: 0,
  },
  reviews: [
    {
      name: {
        type: String,
        required: true,
      },
      rating: {
        type: Number,
        required: true,
      },
      Comment: {
        type: String,
        required: true,
      },
    },
  ],

  // AI-generated fields
  aiDescription: { type: String },
  aiTags: [{ type: String }],
  aiAllergens: [{ type: String }],
  aiBestFor: { type: String },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("FoodItem", foodSchema);
