const express = require("express");
const cors = require("cors");

const app = express();
const notesModel = require("./model/task.model.js");
app.use(express.json());
app.use(cors());

// Notes creation api.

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

// Fetch notes from db.

app.get("/api/notes", async (req, res) => {
  const notes = await notesModel.find();

  res.status(200).json({
    notes,
    message: "Notes fetch successfully.",
  });
});

// DELETE  /api/notes:id
// Delete note with the id from req.params

app.delete("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  await notesModel.findByIdAndDelete(id);

  res.status(200).json({
    message: "Notes Deleted Successfully.",
  });
});

// PATCH : /api/notes/:id
// update the description
// req.body = {description}

app.patch("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { description } = req.body;

  const updatedNotes = await notesModel.findByIdAndUpdate(id, { description });

  res.status(200).json({
    // updatedNotes,
    message: "Note updated successfully.",
  });
});

module.exports = app;
