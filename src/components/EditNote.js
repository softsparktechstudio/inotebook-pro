import React, { useContext, useState } from "react";
import { NoteContext } from "../context/NoteContext";
import { useParams, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";

const EditNote = () => {
  const { id } = useParams();
  const { notes, updateNote } = useContext(NoteContext);
  const navigate = useNavigate();

  const noteData = notes.find(n => n.id === id);

  const [note, setNote] = useState(noteData);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateNote(id, note.title, note.description, note.category);
    navigate("/notes");
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ padding: "20px" }}>
        <h2>Edit Note</h2>
        <form onSubmit={handleSubmit}>
          <input value={note.title}
            onChange={(e) => setNote({...note, title:e.target.value})} />
          <br />
          <textarea value={note.description}
            onChange={(e) => setNote({...note, description:e.target.value})} />
          <br />
          <input value={note.category}
            onChange={(e) => setNote({...note, category:e.target.value})} />
          <br />
          <button type="submit">Update</button>
        </form>
      </div>
    </div>
  );
};

export default EditNote;
