import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      console.log("LOGIN RESPONSE 👉", res.data);

      const token = res.data.token;
      const user  = res.data.user;

      if (!token || !user) {
        alert("Invalid login response from server");
        return;
      }

      localStorage.setItem("userToken", token);
      localStorage.setItem("user", JSON.stringify(user));

      // 🔥 HARD REDIRECT (NO STATE / NAVBAR RACE)
      window.location.replace("/dashboard");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-overlay"></div>

      <div className="login-box">
        <button
          className="login-cancel-btn"
          onClick={() => navigate("/")}
          title="Back to Home"
        >
          ✕
        </button>

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
