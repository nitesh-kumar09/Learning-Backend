// Import the built-in 'fs' (File System) module
const fs = require("fs");

// Write text synchronously to a file in another folder (creates or overwrites it)
fs.writeFileSync('../01_running_first_code_of_nodejs/text.txt', 'Hey! This is Nitesh.');

// Read the updated file synchronously and store the Buffer
const readFileData = fs.readFileSync(
  "../01_running_first_code_of_nodejs/text.txt",
);

// Convert the Buffer to a string and log it to the console
console.log(readFileData.toString());

// Log the Node.js global object
console.log(globalThis);
console.log("end");
