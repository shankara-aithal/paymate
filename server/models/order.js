const mongoose = require("mongoose");
const { Schema } = mongoose;

const productSchema = new Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "product" },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
});

const orderSchema = new Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    location: { type: String },
    city: { type: String },
    pin: { type: String },
    address: { type: String },
    note: { type: String },
    paymentStatus: { type: String, default: "pending" }, // or 'completed'
    paymentMethod: { type: String, enum: ["cod", "upi"], required: true },
    transactionId: { type: String },
    products: [productSchema],
    feedback: { type: String },
    rating: { type: String },
    status: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("order", orderSchema);
