import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom px-4">
      <h4 className="text-white">📘 iNotebook Pro</h4>

      {currentUser && (
        <div className="ms-auto d-flex align-items-center text-white">
          <span className="me-3">
            <i className="bi bi-person-circle me-1"></i>
            {currentUser.name}
          </span>
          <button
            className="btn btn-sm btn-light"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
