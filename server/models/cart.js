const mongoose = require("mongoose");
const { Schema } = mongoose;
const cartSchema = new Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "product" },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    quantity: {
      type: String,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("cart", cartSchema);
