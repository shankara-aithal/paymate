const express = require("express");
const router = express.Router();
const multer = require("multer");
const {
  Register,
  Login,
  GetProfile,
  UpdateUserProfile,
} = require("../controllers/auth");
const { verifyUserToken } = require("../Middleware/authUser");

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

router.post("/register", Register);
router.post("/login", Login);
router.get("/getProfile", verifyUserToken, GetProfile);
router.put(
  "/UpdateUserProfile",
  verifyUserToken,
  upload.single("profile"),
  UpdateUserProfile
);
module.exports = router;
