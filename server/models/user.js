const mongoose = require("mongoose");
const { Schema } = mongoose;
const userSchema = new Schema(
  {
    name: {
      type: String,
    },
    email: {
      type: String,
    },
    phone: {
      type: String,
    },
    password: {
      type: String,
    },
    profile: {
      type: String,
    },
    role: {
      type: String,
      enum: ["customer", "employee", "admin"],
      default: "customer",
    },
    addedBy: {
      type: Schema.Types.ObjectId,
      ref: "user",
    },
    status: {
      type: String,
      enum: ["Active", "Deleted", "Blocked"], // Only "Active" or "Deleted" allowed
      default: "Active", // Default status is "Active"
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("user", userSchema);
