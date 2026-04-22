const mongoose = require("mongoose");
const { Schema } = mongoose;
const categorySchema = new Schema(
  {
    title: {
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
module.exports = mongoose.model("category", categorySchema);
