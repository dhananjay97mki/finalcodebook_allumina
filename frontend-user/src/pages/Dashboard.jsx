import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import axios from "axios";
import L from "leaflet";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const Dashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [alumniCount, setAlumniCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    const userData = localStorage.getItem("user");

    if (!token || !userData) return;

    setUser(JSON.parse(userData));

    // Map users
    axios
      .get("http://localhost:5000/api/map/users", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));

    // Alumni count
    axios
      .get("http://localhost:5000/api/users/alumni-count")
      .then((res) => setAlumniCount(res.data.count))
      .catch((err) => console.error(err));
  }, []);

  if (!user) return null;

  return (
    <div className="dashboard-wrapper">

      {/* MAP BACKGROUND */}
      <div className="dashboard-map">
        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          scrollWheelZoom={true}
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

      {/* OVERLAY CONTENT */}
      <div className="dashboard-overlay">

        {/* LEFT PROFILE */}
        <div className="glass profile-card">
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <span>{user.role}</span>
        </div>

        {/* CENTER GREETING */}
        <div className="glass greeting-box">
          <h2>Welcome back, {user.name} 👋</h2>
          <p>Stay connected with alumni events and jobs.</p>
        </div>

        {/* RIGHT PANEL */}
        <div className="right-panel">

          {/* 🔥 MERGED ANNOUNCEMENTS */}
          <div
            className="glass clickable"
            onClick={() => navigate("/announcements")}
          >
            <h4>📢 Announcements</h4>
            <p className="sub-items">
              💼 Jobs <br />
              🎓 Events
            </p>
          </div>

          {/* 🔥 REGISTERED COUNT BOX */}
          <div className="glass stat-box">
            <h2>{alumniCount}</h2>
            <p>Registered Alumni</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
