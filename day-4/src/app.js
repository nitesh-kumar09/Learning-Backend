// Day 4: Express.js CRUD Operations

// Import Express framework
const express = require("express");

// Create Express application instance
const app = express();

// Middleware to read incoming JSON request body
app.use(express.json());

// Temporary storage using an empty array
const notes = [];

// POST API - Create a new note
// req.body contains data sent by the client
// notes.push() adds new data to the array
app.post("/notes", (req, res) => {
  console.log(req.body);

  notes.push(req.body);

  res.send(req.body);
});

// GET API - Read all notes
// Sends all stored notes to the client
app.get("/notes", (req, res) => {
  res.send(notes);
});

// DELETE API - Delete a specific note
// :index is a dynamic route parameter
// req.params.index gets the index from the URL
// JavaScript delete clears this slot but keeps the array length unchanged.
app.delete("/notes/:index", (req, res) => {
  // Get index from URL
  const index = req.params.index;

  // Delete note at the given index
delete notes[req.params.index]

  res.send("Note deleted successfully");
});

// PATCH API - Partially update a note
// Updates only the description of an existing note
app.patch("/notes/:index", (req, res) => {
  // Get index from URL
  const index = req.params.index;

  // Update only description
  notes[index].description = req.body.description;

  res.send("Notes updated successfully");
});

// PUT API - Update complete note
// Updates title and description together
app.put("/notes/:index", (req, res) => {
  const index = req.params.index;

  // Update note fields
  notes[index].title = req.body.title;
  notes[index].description = req.body.description;

  res.send(req.body);
});

// Export app so server.js can use it
module.exports = app;
