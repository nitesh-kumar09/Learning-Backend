const notesModel = require("../model/notes.model");

// create Notes

const createNotes = async (req, res) => {
  const { title, description } = req.body;

  const notes = await notesModel.create({
    title,
    description,
  });

  res.status(201).json({
    notes,
    message: "Notes created successfully.",
  });
};
// Fetch All Notes

const fetchNotes = async (req, res) => {
  const notes = await notesModel.find();

  res.status(200).json({
    notes,
    message: "Notes fetched successfully.",
  });
};

// delete Notes

const deleteNotes = async (req, res) => {
  const { id } = req.params.id;

  await notesModel.findByIdAndDelete(id);

  res.status(200).json({
    message: "Notes delete successfully.",
  });
};

// Update description of the notes

const updateNotes = async (req, res) => {
  const { id } = req.para.id;

  const notes = await notesModel.findByIdAndUpdate(id);

  res.status(200).json({
    notes,
    message: "Notes update successfully.",
  });
};

module.exports = { createNotes, fetchNotes, deleteNotes, updateNotes };
