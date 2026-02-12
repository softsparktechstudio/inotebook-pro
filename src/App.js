import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import AddNote from "./components/AddNote";

import EditNote from "./components/EditNote";

import Profile from "./components/Profile";
import AdminLogin from "./admin/AdminLogin";
import AdminProtectedRoute from "./admin/AdminProtectedRoute";

import Signup from "./components/Signup";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./components/Dashboard";
import Notes from "./components/Notes";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { NoteProvider } from "./context/NoteContext";

function App() {
  return (
    <AuthProvider>
      <NoteProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/add-note" element={<ProtectedRoute><AddNote /></ProtectedRoute>} />
<Route path="/edit/:id" element={<ProtectedRoute><EditNote /></ProtectedRoute>} />
<Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
<Route path="/admin-login" element={<AdminLogin />} />


<Route
  path="/admin/*"
  element={
    <AdminProtectedRoute>
      <AdminLayout />
    </AdminProtectedRoute>
  }
/>

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/notes"
              element={
                <ProtectedRoute>
                  <Notes />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </NoteProvider>
    </AuthProvider>
  );
}

export default App;
