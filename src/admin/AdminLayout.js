import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminDashboard from "./AdminDashboard";
import AdminUsers from "./AdminUsers";
import AdminNotes from "./AdminNotes";

const AdminLayout = () => {
  return (
    <>
      <AdminSidebar />
      <div className="admin-main">
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="notes" element={<AdminNotes />} />
        </Routes>
      </div>
    </>
  );
};

export default AdminLayout;
