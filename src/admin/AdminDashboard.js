import React from "react";

const AdminDashboard = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const notes = JSON.parse(localStorage.getItem("notes")) || [];

  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row">
        <div className="col-md-4">
          <div className="card admin-card p-4 text-center">
            <h3>{users.length}</h3>
            <p>Total Users</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card admin-card p-4 text-center">
            <h3>{notes.length}</h3>
            <p>Total Notes</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
