import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getNotes, addNote, deleteNote } from "./api";
import NotesList from "./components/NotesList";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await getNotes();
      setNotes(res.data);
    } catch {
      toast.error("Failed to load notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const handleAdd = async () => {
    if (!input.trim()) return;
    try {
      setLoading(true);
      const res = await addNote(input);
      setNotes([...notes, res.data]);
      setInput("");
      toast.success("Note added!");
    } catch {
      toast.error("Failed to save note");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes(notes.filter(n => n.id !== id));
      toast.success("Note deleted!");
    } catch {
      toast.error("Failed to delete note");
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>📝 QuickNotes</h2>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Type a note..."
      />
      <button onClick={handleAdd}>Save</button>

      {loading && <p>Loading...</p>}

      <NotesList notes={notes} onDelete={handleDelete} />

      {/* Toast container */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
