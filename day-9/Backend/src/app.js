const express = require("express");
const app = express();
const cors = require("cors");
const notesRoutes = require("./routes/notes.routes.js");

app.use(express.json());
app.use(cors());

app.use("/api", notesRoutes);

module.exports = app;
