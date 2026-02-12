import React, { useContext, useState } from "react";
import { NoteContext } from "../context/NoteContext";
import Sidebar from "./Sidebar";
import { Link } from "react-router-dom";

const Notes = () => {
  const { notes, deleteNote } = useContext(NoteContext);
  const [search, setSearch] = useState("");

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Sidebar />
      <div className="main-content">

        <div className="d-flex justify-content-between mb-3">
          <input
            className="form-control w-50"
            placeholder="Search Notes..."
            onChange={(e) => setSearch(e.target.value)}
          />

          <Link to="/add-note">
            <button className="btn btn-gradient">
              <i className="bi bi-plus"></i> Add Note
            </button>
          </Link>
        </div>

        <div className="row">
          {filteredNotes.map(note => (
            <div className="col-md-4 mb-4" key={note.id}>
              <div className="card card-custom p-3">
                <h5>{note.title}</h5>
                <p>{note.description}</p>
                <span className="badge bg-primary">
                  {note.category}
                </span>
                <div className="mt-3">
                  <Link to={`/edit/${note.id}`}>
                    <button className="btn btn-sm btn-warning me-2">
                      Edit
                    </button>
                  </Link>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteNote(note.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
  );
};

export default Notes;
