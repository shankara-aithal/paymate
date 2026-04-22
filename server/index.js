const express = require("express");
const connectToMongoDb = require("./db");
require("dotenv").config();
connectToMongoDb();
const cors = require("cors");
const app = express();
app.use(express.json());
app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});
const corsOptions = {
  origin: ["http://localhost:5173/"],
  optionSuccessStatus: 200,
};
app.use(cors(corsOptions));
// app.use(cors());

const PORT = process.env.PORT || 7007;
app.use("/user", require("./routes/auth"));
app.use("/admin", require("./routes/adminRoutes"));
app.use("/employee", require("./routes/employeeRoutes"));
app.use("/customer", require("./routes/customerRoutes"));
app.use("/uploads/picture", express.static("./uploads"));
app.listen(PORT, () => {
  console.log(`Server is listening on ${PORT}`);
  //   console.log("Server is listening on" + PORT);
});
