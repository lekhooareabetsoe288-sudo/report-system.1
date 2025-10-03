import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setLoggedIn, setUser }) {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !role) {
      alert("Please enter username and select role");
      return;
    }

    const userData = { username, role };
    localStorage.setItem("loggedUser", JSON.stringify(userData)); // save session
    setUser(userData);
    setLoggedIn(true);

    navigate("/dashboard"); // go straight to dashboard
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ padding: "8px", margin: "5px", width: "200px" }}
      /><br/>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={{ padding: "8px", margin: "5px", width: "215px" }}
      >
        <option value="">Select Role</option>
        <option value="student">Student</option>
        <option value="lecturer">Lecturer</option>
        <option value="prl">PRL</option>
        <option value="pl">PL</option>
      </select><br/>
      <button
        onClick={handleLogin}
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Login
      </button>
    </div>
  );
}
