// ======================================================
// DAY 5: REST API & HTTP STATUS CODES
// ======================================================
//
// Topics Covered:
// 1. REST API Introduction
// 2. HTTP Methods
// 3. HTTP Status Codes (200, 201, 204)
// 4. MongoDB Atlas Introduction
// 5. MongoDB Compass
// 6. Postman API Testing
//
// ======================================================

// STEP 1: Load environment variables
// dotenv reads variables from the .env file
// and makes them available through process.env.

require("dotenv").config();

// STEP 2: Import Express
const express = require("express");

// STEP 3: Create Express application
const app = express();

// STEP 4: Middleware
// express.json() parses incoming JSON request bodies.
// After parsing, data becomes available in req.body.

app.use(express.json());

// STEP 5: Temporary notes storage
// Currently, notes are stored inside a JavaScript array.
// This is temporary storage, not database storage.
//
// Data will be lost when the server restarts.

const notes = [];

// ======================================================
// POST API - CREATE NOTES
// ======================================================
//
// Method: POST
// Endpoint: /notes
//
// Purpose:
// Create a new note using data received from the client.
//
// req.body:
// Contains the data sent by the client.
//
// notes.push():
// Adds the new note to the notes array.
//
// HTTP STATUS CODE: 201
// 201 Created means a new resource was successfully created.
//
// ======================================================

app.post("/notes", (req, res) => {
  // Add incoming note to the array
  notes.push(req.body);

  // Return created notes and success message
  res.status(201).json({
    notes: notes,
    message: "Notes created successfully.",
  });
});

// ======================================================
// GET API - FETCH NOTES
// ======================================================
//
// Method: GET
// Endpoint: /notes
//
// Purpose:
// Retrieve all notes stored in the array.
//
// HTTP STATUS CODE: 200
// 200 OK means the request was successful.
//
// ======================================================

app.get("/notes", (req, res) => {
  // Send all available notes
  res.status(200).json({
    notes: notes,
    message: "Notes Fetch successfully.",
  });
});

// ======================================================
// DELETE API - DELETE A NOTE
// ======================================================
//
// Method: DELETE
// Endpoint: /notes/:index
//
// :index is a dynamic route parameter.
//
// req.params.index:
// Gets the index value from the URL.
//
// HTTP STATUS CODE: 204
// 204 No Content means the request was successful
// and the response should not contain a body.
//
// ======================================================

app.delete("/notes/:index", (req, res) => {
  // This clears the indexed slot but keeps the array length unchanged.
  delete notes[req.params.index];

  // 204 response must not contain JSON or a message
  res.status(204).end();
});

// ======================================================
// PATCH API - UPDATE NOTE
// ======================================================
//
// Method: PATCH
// Endpoint: /notes/:index
//
// Purpose:
// Partially update an existing note.
//
// req.params.index:
// Identifies which note should be updated.
//
// req.body.description:
// Contains the updated description.
//
// HTTP STATUS CODE: 200
// 200 OK means the update request was successful.
//
// ======================================================

app.patch("/notes/:index", (req, res) => {
  // Update only the description field
  notes[req.params.index].description = req.body.description;

  // Return updated notes and success message
  res.status(200).json({
    notes: notes,
    message: "Notes updated Successfully.",
  });
});

// STEP 6: Export Express application
// server.js imports this app and starts the server.

module.exports = app;
