const mongoose = require("mongoose");
const { Schema } = mongoose;
const productSchema = new Schema(
  {
    category: { type: mongoose.Schema.Types.ObjectId, ref: "category" },
    title: {
      type: String,
    },
    picture: {
      type: String,
    },
    price: {
      type: String,
    },
    unitOfMeasure: {
      type: String,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Available", "Deleted", "Unavailable"], // Only "Available" or "Deleted" allowed
      default: "Available", // Default status is "Available"
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("product", productSchema);
