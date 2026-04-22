const express = require("express");
const {
  GetUsers,
  InsertCategory,
  ViewCategories,
  deleteCategory,
  updateCategory,
  InsertProduct,
  ViewProducts,
  deleteProduct,
  updateProduct,
  getOrders,
  updateOrder,
  getDashboardStats,
  getOrderFeedbacks,
} = require("../controllers/admin");
const { verifyUserToken } = require("../Middleware/authUser");
const { Register } = require("../controllers/auth");
const multer = require("multer");
const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now();

    cb(null, uniqueSuffix + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

router.get("/getUsers/:user", verifyUserToken, GetUsers);
router.post("/insertCategory", verifyUserToken, InsertCategory);
router.get("/viewCategories", verifyUserToken, ViewCategories);
router.put("/updateCategory/:id", verifyUserToken, updateCategory);
router.delete("/deleteCategory/:id", verifyUserToken, deleteCategory);
router.post("/register", verifyUserToken, Register);
router.post(
  "/insertProduct",
  upload.single("picture"),
  verifyUserToken,
  InsertProduct
);
router.put(
  "/updateProduct/:id",
  upload.single("picture"),
  verifyUserToken,
  updateProduct
);
router.delete("/deleteProduct/:id", verifyUserToken, deleteProduct);
router.get("/viewProducts", verifyUserToken, ViewProducts);
router.get("/getOrders", verifyUserToken, getOrders);
router.put("/updateOrder/:id", verifyUserToken, updateOrder);
router.get("/getDashboardStats", verifyUserToken, getDashboardStats);
router.get("/getOrderFeedbacks", verifyUserToken, getOrderFeedbacks);
module.exports = router;
