import React, { useState, useContext } from "react";
import { NoteContext } from "../context/NoteContext";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";

const AddNote = () => {
  const { addNote } = useContext(NoteContext);
  const navigate = useNavigate();

  const [note, setNote] = useState({
    title: "",
    description: "",
    category: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!note.title || !note.description) {
      alert("Please fill all required fields");
      return;
    }

    addNote(note.title, note.description, note.category);

    alert("Note Added Successfully");

    navigate("/notes");
  };

  return (
    <>
      <Sidebar />
      <div className="main-content">
        <div className="card card-custom p-4">
          <h4 className="mb-3">Add New Note</h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Title</label>
              <input
                type="text"
                className="form-control"
                onChange={(e) =>
                  setNote({ ...note, title: e.target.value })
                }
              />
            </div>

            <div className="mb-3">
              <label>Description</label>
              <textarea
                className="form-control"
                rows="4"
                onChange={(e) =>
                  setNote({ ...note, description: e.target.value })
                }
              />
            </div>

            <div className="mb-3">
              <label>Category</label>
              <input
                type="text"
                className="form-control"
                onChange={(e) =>
                  setNote({ ...note, category: e.target.value })
                }
              />
            </div>

            <button type="submit" className="btn btn-gradient">
              Add Note
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddNote;
