import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import L from "leaflet";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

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

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [mapUsers, setMapUsers] = useState([]);   // for map
  const [alumniCount, setAlumniCount] = useState(0); // for count
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/");
      return;
    }

    fetchMapUsers();
    fetchApprovedCount();
    fetchRequests();
  }, []);

  // ✅ Map Users
  const fetchMapUsers = async () => {
    const token = localStorage.getItem("adminToken");
    const res = await axios.get(
      "http://localhost:5000/api/map/users",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setMapUsers(res.data);
  };

  // ✅ Accurate Approved Count
  const fetchApprovedCount = async () => {
    const token = localStorage.getItem("adminToken");
    const res = await axios.get(
      "http://localhost:5000/api/admin/approved-count",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setAlumniCount(res.data.count);
  };

  // ✅ Pending Requests
  const fetchRequests = async () => {
    const token = localStorage.getItem("adminToken");
    const res = await axios.get(
      "http://localhost:5000/api/admin/requests",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setRequests(res.data);
  };

  return (
    <>
      <Navbar />

      <div className="dashboard-wrapper">

        {/* MAP */}
        <div className="dashboard-map">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            scrollWheelZoom={true}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {mapUsers.map(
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

        {/* LEFT SIDE CARDS */}
        <div className="dashboard-overlay">

          <div className="left-panel">

            {/* ✅ Accurate Count */}
            <div className="glass stat-card">
              <h2>{alumniCount}</h2>
              <p>Registered Alumni</p>
            </div>

            <div
              className="glass stat-card clickable"
              onClick={() => navigate("/admin/requests")}
            >
              <h2>{requests.length}</h2>
              <p>Pending Requests</p>
            </div>

            <div
              className="glass stat-card clickable"
              onClick={() => navigate("/posts")}
            >
              <h3>View Posts</h3>
            </div>

          </div>

        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
