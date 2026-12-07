
const mongoose = require('mongoose');

// A schema describes the fields Mongoose stores for each note document.
const notesSchema = new mongoose.Schema({
    title:String,
    description:String
})

// The model is the interface route handlers use to query and change note documents.
const notesModel = mongoose.model('notes',notesSchema);

module.exports = notesModel

