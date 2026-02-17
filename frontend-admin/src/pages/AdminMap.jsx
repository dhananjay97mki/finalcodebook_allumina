import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import axios from "axios";
import L from "leaflet";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

// ✅ FIX LEAFLET ICON ISSUE
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const AdminMap = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchQuery = new URLSearchParams(location.search).get("q");

  const [users, setUsers] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  const hasSearch = Boolean(searchQuery);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    const url = hasSearch
      ? `http://localhost:5000/api/map/search?q=${searchQuery}`
      : `http://localhost:5000/api/map/users`;

    axios
      .get(url, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUsers(res.data))
      .catch(console.error);
  }, [searchQuery, hasSearch]);

  const handleSearch = () => {
    if (searchInput.trim()) {
      navigate(`/admin/map?q=${encodeURIComponent(searchInput)}`);
    }
  };

  return (
    <>
      {/* 🔵 ADMIN NAVBAR */}
      <Navbar />

      {/* 🔍 SEARCH BAR (LEFT + SMALL) */}
      <div
        style={{
          padding: "12px 16px",
          background: "#f8fafc",
          borderBottom: "1px solid #e5e7eb",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <input
          type="text"
          placeholder="Search alumni..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{
            width: "260px",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #cbd5f5",
            fontSize: "14px",
          }}
        />

        <button
          onClick={handleSearch}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          Search
        </button>
      </div>

      {/* 🗺️ MAP + RESULTS */}
      <div style={{ display: "flex", height: "calc(100vh - 130px)" }}>
        
        {/* 🟡 LEFT SEARCH RESULTS */}
        {hasSearch && (
          <div
            style={{
              width: "320px",
              overflowY: "auto",
              padding: "16px",
              background: "#ffffff",
              borderRight: "1px solid #e5e7eb",
            }}
          >
            <h3 style={{ marginBottom: "12px" }}>Search Results</h3>

            {users.length === 0 && <p>No users found</p>}

            {users.map((u) => (
              <div
                key={u._id}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  padding: "10px",
                  marginBottom: "10px",
                }}
              >
                <strong>{u.name}</strong>
                <div>{u.course}</div>
                <div>{u.city}</div>
                <div>{u.company}</div>
                <div>{u.graduationYear}</div>
              </div>
            ))}
          </div>
        )}

        {/* 🗺️ MAP */}
        <div style={{ flex: 1 }}>
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {users.map(
              (u) =>
                u.location?.lat &&
                u.location?.lng && (
                  <Marker
                    key={u._id}
                    position={[u.location.lat, u.location.lng]}
                  >
                    <Popup>
                      <b>{u.name}</b>
                      <br />
                      Course: {u.course}
                      <br />
                      City: {u.city}
                      <br />
                      Company: {u.company}
                      <br />
                      Role: {u.jobRole}
                      <br />
                      Graduation: {u.graduationYear}
                    </Popup>
                  </Marker>
                )
            )}
          </MapContainer>
        </div>
      </div>
    </>
  );
};

export default AdminMap;
