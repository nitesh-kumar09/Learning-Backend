// Import the built-in 'http' module to create an HTTP web server
const http = require('http');

// Create a server that listens for incoming requests (req) and sends responses (res)
const server = http.createServer((req, res) => {
    // Log the incoming request object (URL, headers, method, etc.)
    console.log(req);
    // Send a plain text response and end the request-response cycle
    res.end("Hello! From Nodejs.");
});

// Start the server and listen on port 3000 (visit http://localhost:3000)
server.listen(3000);