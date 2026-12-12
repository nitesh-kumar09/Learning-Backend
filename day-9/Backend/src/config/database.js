const mongoose = require("mongoose");

const connectToDb = async () => {
  try {
    mongoose.connect(process.env.MONGO_URI);
    console.log("Databse is connected.");
  } catch (error) {
    console.log("Database connection failed: ", error.message);
    throw error;
  }
};

module.exports = connectToDb;
