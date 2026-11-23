// Day 4: Server Entry Point

// Load environment variables from .env
require("dotenv").config();

// Import Express application from src/app.js
const app = require("./src/app");

// Get port from environment variable
// Use 5000 if PORT is not available
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
