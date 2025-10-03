import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./login";
import Dashboard from "./Dashboard";
import StudentDashboard from "./studentDashboard";
import LecturerDashboard from "./LecturerDashboard";
import PRLDashboard from "./PRLDashboard";
import PLDashboard from "./PLDashboard";
import Navbar from "./Navbar";  // ✅ import Navbar

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if (storedUser) {
      setUser(storedUser);
      setLoggedIn(true);
    }
  }, []);

  return (
    <Router>
      <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
        {/* ✅ Use Navbar */}
        <Navbar loggedIn={loggedIn} setLoggedIn={setLoggedIn} setUser={setUser} />

        <Routes>
          <Route path="/" element={<h1>Welcome to LUCT Reporting System</h1>} />
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} setUser={setUser} />} />
          <Route path="/dashboard" element={loggedIn ? <Dashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/student-dashboard" element={loggedIn && user?.role === "student" ? <StudentDashboard /> : <Navigate to="/login" />} />
          <Route path="/lecturer-dashboard" element={loggedIn && user?.role === "lecturer" ? <LecturerDashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/prl-dashboard" element={loggedIn && user?.role === "prl" ? <PRLDashboard /> : <Navigate to="/login" />} />
          <Route path="/pl-dashboard" element={loggedIn && user?.role === "pl" ? <PLDashboard /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
