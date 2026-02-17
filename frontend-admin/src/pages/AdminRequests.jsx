import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./AdminRequests.css";

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);

  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/requests",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRequests(res.data);
    } catch (err) {
      console.log("Error fetching requests");
    }
  };

  const handleApprove = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/approve/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRequests();
    } catch (err) {
      alert("Approve failed");
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/admin/reject/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchRequests();
    } catch (err) {
      alert("Reject failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="requests-wrapper">
        <h2>Pending Requests</h2>

        {requests.length === 0 && <p>No pending requests</p>}

        {requests.map((user) => (
          <div key={user._id} className="request-card">
            <div>
              <strong>{user.name}</strong>
              <p>{user.email}</p>
              <p>{user.city}</p>
            </div>

            <div className="btn-group">
              <button
                className="approve-btn"
                onClick={() => handleApprove(user._id)}
              >
                Approve
              </button>

              <button
                className="reject-btn"
                onClick={() => handleReject(user._id)}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default AdminRequests;
