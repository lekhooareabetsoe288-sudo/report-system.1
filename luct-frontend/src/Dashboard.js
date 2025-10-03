import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard({ user, setLoggedIn, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    setLoggedIn(false);
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h2>Main Dashboard</h2>
      <p>Welcome, <strong>{user.username}</strong> ({user.role})</p>

      <div style={{ marginTop: "20px" }}>
        <h3>Available Dashboards</h3>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "250px" }}>
          <Link to="/student-dashboard" style={{ margin: "5px" }}>Student Dashboard</Link>
          <Link to="/lecturer-dashboard" style={{ margin: "5px" }}>Lecturer Dashboard</Link>
          <Link to="/prl-dashboard" style={{ margin: "5px" }}>PRL Dashboard</Link>
          <Link to="/pl-dashboard" style={{ margin: "5px" }}>PL Dashboard</Link>
        </div>
      </div>

      <button
        onClick={handleLogout}
        style={{
          marginTop: "20px",
          padding: "8px 15px",
          background: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </div>
  );
}
