import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import axios from "axios";
import L from "leaflet";
import { useLocation } from "react-router-dom";

// FIX MARKER ICON
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const MapPage = () => {
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get("q");
  const [users, setUsers] = useState([]);

  const hasSearch = Boolean(searchQuery);

  useEffect(() => {
    const token = localStorage.getItem("userToken");

    const url = hasSearch
      ? `http://localhost:5000/api/map/search?q=${searchQuery}`
      : `http://localhost:5000/api/map/users`;

    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setUsers(res.data))
      .catch((err) => {
        console.error(err);
        alert("Unauthorized. Please login again.");
      });
  }, [searchQuery, hasSearch]);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* LEFT SEARCH RESULTS */}
      {hasSearch && (
        <div
          style={{
            width: "320px",
            overflowY: "auto",
            padding: "16px",
            background: "#fff",
            borderRight: "1px solid #ddd",
          }}
        >
          <h3>Search Results</h3>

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

      {/* MAP */}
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
                    Graduation: {u.graduationYear}
                    <br />
                    City: {u.city}
                    <br />
                    Company: {u.company}
                    <br />
                    Role: {u.jobRole}
                  </Popup>
                </Marker>
              )
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default MapPage;
