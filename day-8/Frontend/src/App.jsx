import { useEffect, useState, useCallback } from "react";
import axios from "axios";

const App = () => {
  // React state is the source used to render the current list of notes.
  const [notes, setNotes] = useState([]);

  // Load notes from the API. useCallback keeps this function stable for useEffect.
  const fetchNotes = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notes");

      setNotes(res.data.notes || []);
    } catch (error) {
      console.error(
        "API error:",
        error.response?.data?.message || error.message,
      );
    }
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/notes/${id}`);
      console.log(res.data.message);

      // Reload after deletion so the displayed list matches the database.
      await fetchNotes();
    } catch (error) {
      console.error(
        "Delete failed:",
        error.response?.data?.message || error.message,
      );
    }
  };

  // Run the initial fetch after React mounts this component.
  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  // Prevent the browser's page reload, then send the form values to the API.
  /** @param {import("react").FormEvent<HTMLFormElement>} e */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const title = form.elements.title.value.trim();
    const description = form.elements.description.value.trim();

    if (!title || !description) {
      alert("Please enter title and description");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/notes", {
        title,
        description,
      });

      console.log(res.data.message);

      form.reset();

      await fetchNotes();
    } catch (error) {
      console.error(
        "Create note failed:",
        error.response?.data?.message || error.message,
      );
    }
  };

  return (
    <>
      <form className="createNotes" onSubmit={handleSubmit}>
        <input
          className="title"
          placeholder="Title Name"
          type="text"
          name="title"
        />

        <input
          className="description"
          placeholder="Write Description"
          type="text"
          name="description"
        />

        <button type="submit">Create Notes</button>
      </form>

      <div className="notes">
        {notes.map((note) => (
          <div className="note" key={note._id}>
            <h1>{note.title}</h1>
            <p>{note.description}</p>
            {/* Wrap the call in a function so deletion runs only after the click. */}
            <button type="button" onClick={() => handleDelete(note._id)}>
              delete
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;
