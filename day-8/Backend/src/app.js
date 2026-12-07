const express = require("express");
const cors = require("cors");

const app = express();
const notesModel = require("./model/task.model.js");

// Parse incoming JSON bodies and allow browser requests from the frontend origin.
app.use(express.json());
app.use(cors());

// Create a note. The parsed JSON fields are available on req.body.

app.post("/api/notes", async (req, res) => {
  const { title, description } = req.body;

  const notes = await notesModel.create({
    title,
    description,
  });

  res.status(201).json({
    notes,
    message: "Notesh created successfully.",
  });
});

// Read every note from MongoDB and return the array to the client.

app.get("/api/notes", async (req, res) => {
  const notes = await notesModel.find();

  res.status(200).json({
    notes,
    message: "Notes fetch successfully.",
  });
});

// The :id route parameter identifies which note should be removed.

app.delete("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  await notesModel.findByIdAndDelete(id);

  res.status(200).json({
    message: "Notes Deleted Successfully.",
  });
});

// PATCH changes only the supplied description field on the selected note.
app.patch("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { description } = req.body;

  await notesModel.findByIdAndUpdate(id, { description });

  res.status(200).json({
    // Return a simple confirmation; the updated document is not needed by this UI.
    message: "Note updated successfully.",
  });
});

module.exports = app;
