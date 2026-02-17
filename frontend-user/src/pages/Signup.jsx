import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
  const currentYear = new Date().getFullYear();
  const graduationYears = [];
  for (let y = 2000; y <= currentYear; y++) graduationYears.push(y);

  const colleges = [
    'Priyadarshini Bhagwati College of Engineering',
    'Priyadarshini J. L. College of Engineering',
  ];

  const courses = [
    'Computer Science & Engineering',
    'Civil Engineering',
    'Information Technology',
    'Mechanical Engineering',
    'Electrical Engineering',
    'Artificial Intelligence',
    'Electronics & Communication Engineering',
    'Electronics & Telecommunications Engineering',
  ];

  // ================================
  // Token Read
  // ================================
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    collegeName: '',
    enrollmentNumber: '',
    graduationYear: '',
    course: '',
  });

  const navigate = useNavigate();

  // ================================
  // Prefill Logic
  // ================================
  useEffect(() => {
    if (token) {
      axios
        .get(`http://localhost:5000/api/auth/prefill/${token}`)
        .then((res) => {
          setFormData((prev) => ({
            ...prev,
            ...res.data,
          }));
        })
        .catch(() => alert('Invalid signup link'));
    }
  }, [token]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================================
  // Submit Logic (Token + Normal)
  // ================================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (token) {
        // Token based signup
        await axios.post('http://localhost:5000/api/auth/complete-signup', {
          token,
          password: formData.password,
        });
      } else {
        // Normal signup
        await axios.post('http://localhost:5000/api/auth/signup', formData);
      }

      alert('Signup successful! Please login.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-overlay"></div>

      <div className="signup-box">
        <h2>Create Account</h2>
        <p className="subtitle">Register to join OG Alumina</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            value={formData.password}
            onChange={handleChange}
          />

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="student">Student</option>
            <option value="alumni">Alumni</option>
          </select>

          <select
            name="collegeName"
            value={formData.collegeName}
            onChange={handleChange}
            required
          >
            <option value="">Select College Name</option>
            {colleges.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="enrollmentNumber"
            placeholder="Enrollment / Roll Number"
            required
            value={formData.enrollmentNumber}
            onChange={handleChange}
          />

          <select
            name="graduationYear"
            value={formData.graduationYear}
            onChange={handleChange}
            required
          >
            <option value="">Select Graduation Year</option>
            {graduationYears.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <button type="submit">Sign Up</button>
        </form>

        <p className="footer-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
