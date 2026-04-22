const jwt = require("jsonwebtoken");
require("dotenv").config();
const SECRET_KEY = process.env.SECRET_KEY;

const verifyUserToken = async (req, res, next) => {
  try {
    const token = req.header("auth-token");
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Token not provided!" });
    }
    const user = await jwt.verify(token, SECRET_KEY);
    req.user = user.id;
    req.role = user.role;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.json({
        success: false,
        message: "Token has expired. Please log in again.",
      });
    }

    console.error(error);
    return res
      .status(500)
      .json({ success: false, message: "Some internal error occurred!" });
  }
};

module.exports = { verifyUserToken };
