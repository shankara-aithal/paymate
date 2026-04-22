const mongoose = require("mongoose");
require("dotenv").config();
const MONGO_URI = process.env.MONGO_URI;

const connectToMongoDb = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDb connection established!");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectToMongoDb;
