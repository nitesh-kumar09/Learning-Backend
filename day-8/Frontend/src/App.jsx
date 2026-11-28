import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [notes, setNotes] = useState([
    {
      title: "Title 1",
      description: "Description 1",
    },
    {
      title: "Title 2",
      description: "Title 2",
    },
    {
      title: "Title 3",
      description: "Title 3",
    },
    {
      title: "Title 4",
      description: "Title 4",
    },
  ]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/notes")
      .then((res) => {
        // console.log(res.data);
        setNotes(res.data.notes);
      })
      .catch((error) => {
        console.log("API error: ", error.message);
      });
  }, []);

  return (
    <>
      <div className="notes">
        {notes.map((note, index) => (
          <div className="note" key={index}>
            <h1>{note.title}</h1>
            <p>{note.description}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;
