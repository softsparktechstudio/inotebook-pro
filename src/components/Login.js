import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = login(data.email, data.password);

    if (success) {
      navigate("/");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card card-custom p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            className="form-control mb-3"
            placeholder="Email"
            onChange={(e) =>
              setData({ ...data, email: e.target.value })
            }
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            onChange={(e) =>
              setData({ ...data, password: e.target.value })
            }
          />

          <button type="submit" className="btn btn-gradient w-100">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          Don't have an account?{" "}
          <Link to="/signup">Signup</Link>
        </div>
        <div className="text-center mt-3">
  <Link to="/admin-login" className="text-danger">
    Login as Admin
  </Link>
</div>

      </div>
    </div>
  );
};

export default Login;
