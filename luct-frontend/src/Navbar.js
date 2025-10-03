// src/Navbar.js
import React from "react";
import { Link } from "react-router-dom";

function Navbar({ loggedIn, setLoggedIn, setUser }) {
  const handleLogout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    setLoggedIn(false);
  };

  return (
    <nav style={{
      background: "#004d99",
      padding: "10px 20px",
      borderRadius: "8px",
      marginBottom: "20px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <div>
        <Link to="/" style={{ color: "#fff", marginRight: "15px", textDecoration: "none", fontWeight: "bold" }}>
          Home
        </Link>
        {loggedIn && (
          <Link to="/dashboard" style={{ color: "#fff", marginRight: "15px", textDecoration: "none" }}>
            Dashboard
          </Link>
        )}
      </div>
      <div>
        {!loggedIn ? (
          <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>Login</Link>
        ) : (
          <button
            onClick={handleLogout}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "6px 12px",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
