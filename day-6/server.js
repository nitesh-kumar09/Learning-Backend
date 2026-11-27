require("dotenv").config();

// Keep the Express app and database connection setup separate from this entry point.
const app = require("./src/app.js");
const mongoose = require("mongoose");

const connectToDb = () => {
  // DB_URL is supplied locally through .env; keep Atlas credentials out of source code.
  mongoose.connect(process.env.DB_URL).then(() => {
    console.log(`Connected to database.`);
  });
};

const startServer = () => {
  try {
    // Initiate the MongoDB connection before opening the HTTP listener.
    connectToDb();

    // Use the configured port, with 5000 as the local development default.
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server is running on Port: ${PORT}`);
    });
  } catch (error) {
    console.log("Database connection failed: ", error.message);
  }
};


startServer();
