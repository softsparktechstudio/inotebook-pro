import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(data.name, data.email, data.password);
    navigate("/login");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>Signup</h2>
      <input type="text" placeholder="Name"
        onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input type="email" placeholder="Email"
        onChange={(e)=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password"
        onChange={(e)=>setData({...data,password:e.target.value})}/>
      <button type="submit">Signup</button>
    </form>
  );
};

const styles = {
  form: {
    width: "300px",
    margin: "50px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  }
};

export default Signup;
