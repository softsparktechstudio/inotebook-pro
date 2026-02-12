    import React from "react";
import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div className="admin-sidebar">
      <h4 className="mb-4">Admin Panel</h4>

      <Link to="/admin">Dashboard</Link>
      <Link to="/admin/users">Users</Link>
      <Link to="/admin/notes">Notes</Link>
      <button
  className="btn btn-sm btn-danger mt-4"
  onClick={() => {
    localStorage.removeItem("adminAuth");
    window.location.href = "/admin-login";
  }}
>
  Logout
</button>

    </div>

    
  );
};

export default AdminSidebar;
