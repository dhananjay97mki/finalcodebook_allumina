import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import ChatPopup from "./ChatPopup";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("userToken");
  const [searchQuery, setSearchQuery] = useState("");

  // ✅ Safe user parsing
  let currentUser = null;
  if (token) {
    try {
      currentUser = JSON.parse(localStorage.getItem("user"));
    } catch (err) {
      console.error("Invalid user data");
    }
  }

  const handleLogout = () => {
    localStorage.clear();
    window.location.replace("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    setSearchQuery("");
  };

  return (
    <nav className="user-navbar">
      <div className="navbar-wrapper">

        {/* LEFT */}
        <div className="navbar-left">
          <img
            src="/priyadharshni_bhagawati_logo.jpg"
            className="navbar-logo"
            alt="Logo"
          />
          <span className="navbar-title">Alumina</span>
        </div>

        {/* RIGHT */}
        <div className="navbar-right">

          {/* 🔓 GUEST */}
          {!token && (
            <>
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="signup-btn">Signup</Link>
            </>
          )}

          {/* 🔐 LOGGED IN */}
          {token && (
            <>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/announcements" className="nav-link">Announcements</Link>
              <Link to="/profile" className="nav-link">Profile</Link>
              <Link to="/map" className="nav-link">Map</Link>

              {/* ✅ NEW CHAT LINK */}
              <Link to="/chat" className="nav-link">Chat</Link>

              <Link to="/about" className="nav-link">About</Link>

              <form className="navbar-search" onSubmit={handleSearch}>
                <input
                  type="text"
                  placeholder="Search alumni..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">Search</button>
              </form>

              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>

              {/* 💬 Chat Popup (Optional Floating Version) */}
              {currentUser && (
                <ChatPopup currentUser={currentUser} />
              )}
            </>
          )}

        </div>
      </div>

      <div className="navbar-accent"></div>
    </nav>
  );
};

export default Navbar;
