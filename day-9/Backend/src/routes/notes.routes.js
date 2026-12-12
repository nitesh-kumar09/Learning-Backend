const express = require("express");

const router = express.Router();

const {
  createNotes,
  fetchNotes,
  deleteNotes,
  updateNotes,
} = require("../controllers/notes.controller.js");

// create notes router

router.post("/notes", createNotes);

// fetch notes router

router.get("/notes", fetchNotes);

// delete notes rouer

router.delete("/notes/:id", deleteNotes);

// update notes

router.patch("/notes/:id", updateNotes);

module.exports = router;
