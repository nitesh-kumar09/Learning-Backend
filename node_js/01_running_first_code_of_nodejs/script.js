// Import the built-in 'fs' (File System) module to work with files
const fs = require('fs');

// Read the contents of 'text.txt' synchronously (blocks until the file is read)
// Returns a Buffer containing the raw binary data
const readFileData = fs.readFileSync('./text.txt');

// Convert the Buffer to a readable UTF-8 string and print it
console.log(readFileData.toString());

// 'globalThis' is the standard global object in Node.js (similar to 'window' in browsers)
console.log(globalThis);
console.log("end");
