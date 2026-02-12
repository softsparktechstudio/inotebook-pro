import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h5 className="mb-4">Menu</h5>

      <Link to="/">
        <i className="bi bi-speedometer2 me-2"></i> Dashboard
      </Link>

      <Link to="/notes">
        <i className="bi bi-journal-text me-2"></i> My Notes
      </Link>

      <Link to="/add-note">
        <i className="bi bi-plus-circle me-2"></i> Add Note
      </Link>

      <Link to="/profile">
        <i className="bi bi-person me-2"></i> Profile
      </Link>
    </div>
  );
};

export default Sidebar;
