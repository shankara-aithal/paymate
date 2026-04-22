const userSchema = require("../models/user");
const categorySchema = require("../models/category");
const orderSchema = require("../models/order");
const cartSchema = require("../models/cart");
const productSchema = require("../models/product");
const ViewProducts = async (req, res) => {
  try {
    const checkProduct = await productSchema
      .find({ status: "Available" })
      .populate("category");
    const checkCategory = await categorySchema.find({ status: "Available" });
    res.json({
      success: true,
      products: checkProduct,
      categories: checkCategory,
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const ViewSingleProduct = async (req, res) => {
  try {
    // 1. Get the main product
    const checkProduct = await productSchema
      .findById(req.params.id)
      .populate("category");

    if (!checkProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // 2. Get all other available products, excluding the current one
    const otherProducts = await productSchema.find({
      _id: { $ne: req.params.id }, // not equal to current ID
      status: "Available",
    });

    res.json({
      success: true,
      product: checkProduct,
      otherProducts: otherProducts,
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ success: false, message: "Some internal error occurred!" });
  }
};
const addToCart = async (req, res) => {
  try {
    const checkProduct = await productSchema.findById(req.params.id);
    if (!checkProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    const checkProductInCart = await cartSchema.findOne({
      product: req.params.id,
      user: req.user,
    });
    // console.log(checkProductInCart);
    if (checkProductInCart) {
      const { quantity } = req.body;
      const modifiedProduct = {};
      modifiedProduct.quantity = quantity
        ? quantity
        : +checkProductInCart?.quantity + 1;
      await cartSchema.findByIdAndUpdate(checkProductInCart?.id, {
        $set: modifiedProduct,
      });
    } else {
      const addIntoCart = await new cartSchema({
        user: req.user,
        product: req.params.id,
        quantity: 1,
      }).save();
    }
    res.json({
      success: true,
      message: checkProductInCart
        ? "Cart updated"
        : "Product added into the cart!",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const removeFromCart = async (req, res) => {
  try {
    const checkCart = await cartSchema.findById(req.params.id);

    if (!checkCart) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found in cart" });
    }
    await cartSchema.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Product removed from the cart!" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const ViewCart = async (req, res) => {
  try {
    const checkProducts = await cartSchema
      .find({ user: req.user })
      .populate("product");
    res.json({
      success: true,
      products: checkProducts,
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};

const placeOrder = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const {
      name,
      email,
      phone,
      location,
      city,
      pin,
      address,
      note,
      paymentMethod,
      transactionId,
      products,
    } = req.body;

    // Basic validation
    if (
      !name ||
      !email ||
      !phone ||
      !address ||
      !paymentMethod ||
      !products ||
      products.length === 0
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    // If UPI, transactionId is required
    if (paymentMethod === "upi" && !transactionId) {
      return res.status(400).json({
        success: false,
        message: "Transaction ID is required for UPI payments",
      });
    }

    // Construct order
    const newOrder = new orderSchema({
      user: user,
      name,
      email,
      phone,
      location,
      city,
      pin,
      address,
      note,
      paymentMethod,
      transactionId: paymentMethod === "upi" ? transactionId : null,
      paymentStatus: "pending",
      products,
      status: "Placed",
    });

    // Save to DB
    await newOrder.save();
    await cartSchema.deleteMany({ user: user });
    res.json({
      success: true,
      message: "Order placed successfully",
    });
  } catch (error) {
    console.log("Order placement error:", error);
    res
      .status(500)
      .json({ success: false, message: "Some internal error occurred!" });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const orders = await orderSchema
      .find({ user: user })
      .populate("products.product") // optional: populates product details
      .sort({ createdAt: -1 }); // latest orders first

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res
      .status(500)
      .json({ success: false, message: "Some internal error occurred!" });
  }
};
const cancelOrder = async (req, res) => {
  try {
    const order = await orderSchema.findById(req.params.id);
    if (!order) {
      res.json({ success: false, message: "Order not found!" });
    } else {
      const modifiedOrder = {};
      const { status } = req.body;
      if (status) {
        modifiedOrder.status = status;
      }
      await orderSchema.findByIdAndUpdate(req.params.id, {
        $set: modifiedOrder,
      });
      res.json({ success: true, message: "Order has been cancelled" });
    }
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const updateOrder = async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  try {
    const updatedOrder = await orderSchema
      .findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true, runValidators: true }
      )
      .populate("user")
      .populate("products.product");

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    res.json({
      success: true,
      message: "Order updated successfully",
      order: updatedOrder,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  ViewProducts,
  ViewSingleProduct,
  addToCart,
  removeFromCart,
  ViewCart,
  placeOrder,
  getUserOrders,
  cancelOrder,
  updateOrder,
};
