import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";
import EditProfile from "./EditProfile";

const Profile = () => {
  const token = localStorage.getItem("userToken");

  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch(() => alert("Profile load failed"));
  }, [token]);

  if (!user) return <div className="loading">Loading...</div>;

  return (
    <div className="linkedin-profile-page">

      {!editMode ? (
        <div className="linkedin-profile-card">

          {/* COVER */}
          <div className="profile-banner"></div>

          {/* AVATAR */}
          <img
            src={user.profileImage || "/default-avatar.png"}
            className="linkedin-avatar"
            alt="Profile"
          />

          {/* INFO */}
          <div className="profile-info">

            <h1>{user.name}</h1>

            <p className="profile-role">
              {user.jobRole || "Student"}{" "}
              {user.company && `@ ${user.company}`}
            </p>

            <p className="profile-college">
              🎓 Alumni of {user.college || "Priyadarshini J.L College of Engineering"}
            </p>

            <p className="profile-location">
              📍 {user.city || "City not set"}
            </p>

            {/* ONLY EDIT BUTTON */}
            <div className="profile-buttons">
              <button
                className="edit-profile-btn"
                onClick={() => setEditMode(true)}
              >
                Edit Profile
              </button>
            </div>

          </div>
        </div>
      ) : (
        <EditProfile
          user={user}
          setUser={setUser}
          closeEdit={() => setEditMode(false)}
        />
      )}

    </div>
  );
};

export default Profile;
