import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ChatPopup from "../components/ChatPopup";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [pendingCount, setPendingCount] = useState(0);

  const token = localStorage.getItem("adminToken");

  let currentAdmin = null;
  if (token) {
    try {
      currentAdmin = JSON.parse(localStorage.getItem("adminUser"));
    } catch (err) {
      console.error("Invalid admin data");
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/");
  };

  useEffect(() => {
    const fetchPending = async () => {
      try {
        const token = localStorage.getItem("adminToken");
        const res = await axios.get(
          "http://localhost:5000/api/admin/requests",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setPendingCount(res.data.length);
      } catch {
        console.log("Pending fetch failed");
      }
    };

    if (token) fetchPending();
  }, [token]);

  return (
    <nav className="admin-navbar">
      <div className="navbar-wrapper">

        {/* LEFT */}
        <div className="navbar-left">
          <img
            src="/priyadharshni_bhagawati_logo.jpg"
            alt="College Logo"
            className="navbar-logo"
          />
          <span className="navbar-title">
            Priyadharshni Bhagawati AG Alumina
            <span className="admin-tag"> Admin</span>
          </span>
        </div>

        {/* RIGHT */}
        <div className="navbar-right">

          {/* 🔥 HOME (formerly Requests) */}
          <Link to="/dashboard" className="nav-link">
            Home
          </Link>

          {/* 🔥 NEW REQUESTS BUTTON */}
          <Link to="/admin/requests" className="nav-link">
            Requests
            {pendingCount > 0 && (
              <span className="count-badge">{pendingCount}</span>
            )}
          </Link>

          <Link to="/posts" className="nav-link">Posts</Link>
          <Link to="/mail" className="nav-link">Mail</Link>
          <Link to="/admin/map" className="nav-link">Map</Link>
          <Link to="/admin/list" className="nav-link">List</Link>

          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>

          {currentAdmin && (
            <ChatPopup currentUser={currentAdmin} />
          )}

        </div>
      </div>

      <div className="navbar-accent"></div>
    </nav>
  );
};

export default Navbar;
