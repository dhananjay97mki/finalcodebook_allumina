import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AdminLogin.css';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        'http://localhost:5000/api/auth/login',
        formData
      );

      // ✅ Correct role check
      if (res.data.user.role !== 'admin') {
        alert('Not authorized as admin');
        return;
      }

      // ✅ Store only required data
      localStorage.setItem('adminToken', res.data.token);
      localStorage.setItem(
        'adminUser',
        JSON.stringify(res.data.user)
      );

      alert('Admin Login successful');
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-overlay"></div>

      <div className="admin-box">
        <h2>Admin Login</h2>
        <p className="subtitle">Restricted Access</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Admin Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
