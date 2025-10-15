const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

let notes = []; // In-memory store

// GET all notes
app.get("/api/notes", (req, res) => {
  res.json(notes);
});

// POST a new note
app.post("/api/notes", (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "Note text is required" });
  const newNote = { id: uuidv4(), text };
  notes.push(newNote);
  res.status(201).json(newNote);
});

// DELETE a note by ID
app.delete("/api/notes/:id", (req, res) => {
  const { id } = req.params;
  notes = notes.filter(note => note.id !== id);
  res.json({ message: "Note deleted", id });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
