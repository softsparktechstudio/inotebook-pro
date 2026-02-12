import React from "react";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div style={{ padding: "20px" }}>
      <h2>Profile</h2>
      <p>Name: {user?.name}</p>
      <p>Email: {user?.email}</p>
    </div>
  );
};

export default Profile;
