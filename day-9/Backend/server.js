require("dotenv").config();

const app = require("./src/app.js");

const connectToDb = require("./src/config/database.js");

const startServer = async () => {
  try {
    await connectToDb();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  } catch (error) {
    console.log("Server startup failed: ", error.message);
    process.exit(1);
  }
};

startServer();

