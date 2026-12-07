const mongoose = require("mongoose");

// Keep the connection in one module so the server can await it before startup.
const connectToDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected..");
  } catch (error) {
    console.log("Database connection failed: ", error);
    throw error;
  }
};

module.exports = connectToDb;
