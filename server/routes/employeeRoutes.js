const express = require("express");
const {
  GetUsers,
  ViewCategories,
  ViewProducts,
  getOrders,
  updateOrder,
  getDashboardStats,
} = require("../controllers/employee");
const { verifyUserToken } = require("../Middleware/authUser");
const { Register } = require("../controllers/auth");
const router = express.Router();
router.get("/getUsers/:user", verifyUserToken, GetUsers);
router.post("/register", verifyUserToken, Register);
router.get("/viewProducts", verifyUserToken, ViewProducts);
router.get("/getOrders", verifyUserToken, getOrders);
router.get("/getDashboardStats", verifyUserToken, getDashboardStats);
router.put("/updateOrder/:id", verifyUserToken, updateOrder);
router.get("/viewCategories", verifyUserToken, ViewCategories);
module.exports = router;
