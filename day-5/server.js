// ======================================================
// SERVER ENTRY POINT
// ======================================================

// Import Express application from src/app.js
const app = require("./src/app.js");

// Get port from environment variables
// If PORT is unavailable, use 5000.
const PORT = process.env.PORT || 5000;

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
