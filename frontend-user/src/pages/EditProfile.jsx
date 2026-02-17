import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";
import { Country, State, City } from "country-state-city";

const EditProfile = ({ user, setUser, closeEdit }) => {
  const token = localStorage.getItem("userToken");

  const [formData, setFormData] = useState({
    country: user.country || "",
    state: user.state || "",
    city: user.city || "",
    company: user.company || "",
    jobRole: user.jobRole || "",
    lat: user.location?.lat || "",
    lng: user.location?.lng || "",
  });

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [image, setImage] = useState(null);
  const [gpsStatus, setGpsStatus] = useState("");

  /* ================= LOAD COUNTRIES ================= */
  useEffect(() => {
    setCountries(Country.getAllCountries());

    if (user.country) {
      setStates(State.getStatesOfCountry(user.country));
    }

    if (user.country && user.state) {
      setCities(City.getCitiesOfState(user.country, user.state));
    }
  }, []);

  /* ================= COUNTRY CHANGE ================= */
  const handleCountryChange = (e) => {
    const countryCode = e.target.value;

    setFormData({
      ...formData,
      country: countryCode,
      state: "",
      city: "",
    });

    setStates(State.getStatesOfCountry(countryCode));
    setCities([]);
  };

  /* ================= STATE CHANGE ================= */
  const handleStateChange = (e) => {
    const stateCode = e.target.value;

    setFormData({
      ...formData,
      state: stateCode,
      city: "",
    });

    setCities(City.getCitiesOfState(formData.country, stateCode));
  };

  /* ================= LIVE LOCATION ================= */
  const detectLiveLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setGpsStatus("Detecting location...");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setFormData({
          ...formData,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setGpsStatus("📍 Live location captured");
      },
      () => {
        alert("Location permission denied");
        setGpsStatus("");
      }
    );
  };

  /* ================= SAVE PROFILE ================= */
  const handleSubmit = async () => {
    try {
      const data = new FormData();

      Object.entries(formData).forEach(([k, v]) => {
        if (v) data.append(k, v);
      });

      if (image) data.append("profileImage", image);

      const res = await axios.put(
        "http://localhost:5000/api/users/profile",
        data,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUser(res.data.user);
      closeEdit();
    } catch (err) {
      alert("❌ Profile update failed");
    }
  };

  return (
    <div className="edit-profile-wrapper">
      <div className="edit-profile-card">
        <h2 className="edit-title">Edit Profile</h2>

        {/* IMAGE */}
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
        />

        {/* COUNTRY */}
        <select value={formData.country} onChange={handleCountryChange}>
          <option value="">Select Country</option>
          {countries.map((c) => (
            <option key={c.isoCode} value={c.isoCode}>
              {c.name}
            </option>
          ))}
        </select>

        {/* STATE */}
        <select value={formData.state} onChange={handleStateChange}>
          <option value="">Select State</option>
          {states.map((s) => (
            <option key={s.isoCode} value={s.isoCode}>
              {s.name}
            </option>
          ))}
        </select>

        {/* CITY */}
        <select
          value={formData.city}
          onChange={(e) =>
            setFormData({ ...formData, city: e.target.value })
          }
        >
          <option value="">Select City</option>
          {cities.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        {/* LIVE LOCATION */}
        <button
          type="button"
          className="live-location-btn"
          onClick={detectLiveLocation}
        >
          📍 Use Live Location
        </button>

        <p className="location-note">
          Allow location access to improve map accuracy
        </p>

        {gpsStatus && (
          <p className="gps-success">{gpsStatus}</p>
        )}

        {/* COMPANY */}
        <input
          placeholder="Company"
          value={formData.company}
          onChange={(e) =>
            setFormData({ ...formData, company: e.target.value })
          }
        />

        {/* JOB ROLE */}
        <input
          placeholder="Job Role"
          value={formData.jobRole}
          onChange={(e) =>
            setFormData({ ...formData, jobRole: e.target.value })
          }
        />

        {/* BUTTONS */}
        <div className="edit-btn-group">
          <button className="save-btn" onClick={handleSubmit}>
            Save
          </button>

          <button className="cancel-btn" onClick={closeEdit}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
