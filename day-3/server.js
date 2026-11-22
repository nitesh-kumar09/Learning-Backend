
/*
========================================================
DAY 3: BUILDING GET AND POST APIs USING EXPRESS.JS
========================================================

Topics Covered:

1. dotenv configuration
2. Importing Express
3. Creating Express Application
4. Middleware (express.json())
5. Environment Variables
6. Creating an Array to Store Data
7. POST API - Create Notes
8. GET API - Read Notes
9. Request Object (req)
10. Response Object (res)
11. Testing APIs using Postman

========================================================
*/


// STEP 1: Load Environment Variables
// dotenv loads variables from the .env file.
// These variables become accessible through process.env.

require('dotenv').config();


// STEP 2: Import Express
// Express is a Node.js framework used to create
// web servers and build APIs.

const express = require('express');


// STEP 3: Create Express Application
// express() creates an application instance.
// We use "app" to define routes and middleware.

const app = express();


// STEP 4: Configure Middleware
// express.json() is built-in Express middleware.
//
// It reads incoming JSON request bodies
// and converts them into JavaScript objects.
//
// Without this middleware, req.body may be undefined
// for incoming JSON requests.

app.use(express.json());


// STEP 5: Define Server Port
// process.env.PORT reads the PORT value from .env.
// If PORT is not available, the server uses 5000.

const PORT = process.env.PORT || 5000;


// STEP 6: Create Temporary Data Storage
// An empty array is created to store notes.
//
// We will push new notes into this array using POST API.
// We will retrieve all notes using GET API.
//
// IMPORTANT:
// This data is stored only in server memory.
// When the server restarts, all notes will be lost.
//
// Later, we will use MongoDB to store permanent data.

const notes = [];


// ========================================================
// STEP 7: POST API - CREATE NEW NOTES
// ========================================================

// HTTP Method: POST
// Endpoint: /notes
//
// Purpose:
// Receive note data from the client and store it
// inside the notes array.
//
// req.body:
// Contains the JSON data sent by the client.
//
// notes.push():
// Adds the received note object to the array.
//
// res.send():
// Sends a response back to the client.

app.post('/notes', (req, res) => {

    // Check the data received from the client.
    console.log(req.body);

    // Store the received note inside the notes array.
    notes.push(req.body);

    // Send success response to the client.
    res.status(201).send('Note created successfully!');

});


// ========================================================
// STEP 8: GET API - FETCH ALL NOTES
// ========================================================

// HTTP Method: GET
// Endpoint: /notes
//
// Purpose:
// Retrieve all notes stored inside the notes array.
//
// res.json():
// Sends the notes array as a JSON response.

app.get('/notes', (req, res) => {

    // Return all stored notes to the client.
    res.status(200).json(notes);

});


// ========================================================
// STEP 9: START THE SERVER
// ========================================================

// app.listen() starts the Express server.
//
// PORT:
// Defines the port on which the server listens.
//
// Callback:
// Executes after the server successfully starts.

app.listen(PORT, () => {

    console.log(`Server is running on port: ${PORT}`);

});
