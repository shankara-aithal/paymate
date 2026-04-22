const express = require("express");
const {
  ViewProducts,
  ViewSingleProduct,
  addToCart,
  removeFromCart,
  ViewCart,
  placeOrder,
  getUserOrders,
  cancelOrder,
  updateOrder,
} = require("../controllers/user");
const { verifyUserToken } = require("../Middleware/authUser");
const router = express.Router();

router.get(
  "/viewProducts",
  // verifyUserToken,
  ViewProducts
);
router.get(
  "/ViewSingleProduct/:id",
  // verifyUserToken,
  ViewSingleProduct
);
router.post("/addToCart/:id", verifyUserToken, addToCart);
router.delete("/removeFromCart/:id", verifyUserToken, removeFromCart);
router.get("/ViewCart", verifyUserToken, ViewCart);
router.post("/placeOrder", verifyUserToken, placeOrder);
router.get("/getUserOrders", verifyUserToken, getUserOrders);
router.put("/cancelOrder/:id", verifyUserToken, cancelOrder);
router.put("/updateOrder/:id", verifyUserToken, updateOrder);
module.exports = router;
