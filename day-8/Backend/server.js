require("dotenv").config();
const app = require("./src/app.js");

const connectToDb = require("./src/config/database.js");

// Connect before listening so requests do not arrive before MongoDB is ready.
const startServer = async () => {
  try {
    await connectToDb();

    // Use the configured port, with 5000 as the local development default.
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server is running on PORT: ${PORT}`);
    });
  } catch (error) {
    console.log("Server startup failed: ", error.message);
    process.exit(1);
  }
};

startServer();
