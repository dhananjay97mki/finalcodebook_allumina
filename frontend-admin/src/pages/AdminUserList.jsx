import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { City } from "country-state-city";
import "./AdminUserList.css";

const AdminUserList = () => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [filters, setFilters] = useState({
    year: "",
    city: "",
    branch: "",
  });

  // ✅ PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  // ✅ YEAR RANGE (2000 → Current Year)
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - 1999 },
    (_, i) => 2000 + i
  );

  // ✅ ALL CITIES (India)
  const allCities = City.getCitiesOfCountry("IN") || [];

  // ✅ BRANCH LIST (FROM YOUR IMAGE)
  const branches = [
    "Computer Science & Engineering",
    "Civil Engineering",
    "Information Technology",
    "Mechanical Engineering",
    "Electrical Engineering",
    "Artificial Intelligence",
    "Electronics & Communication Engineering",
    "Electronics & Telecommunications Engineering",
  ];

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      navigate("/");
      return;
    }

    fetchApprovedUsers();
  }, []);

  const fetchApprovedUsers = async () => {
    const token = localStorage.getItem("adminToken");
    const res = await axios.get(
      "http://localhost:5000/api/admin/approved-users",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setUsers(res.data);
  };

  /* ================= SEARCH + FILTER ================= */
  const filteredUsers = users.filter((u) => {
    const matchesFilters =
      (!filters.year || String(u.graduationYear) === filters.year) &&
      (!filters.city || u.city === filters.city) &&
      (!filters.branch || u.jobRole === filters.branch);

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      u.name?.toLowerCase().includes(search) ||
      u.email?.toLowerCase().includes(search) ||
      u.city?.toLowerCase().includes(search) ||
      u.jobRole?.toLowerCase().includes(search) ||
      u.company?.toLowerCase().includes(search) ||
      String(u.graduationYear || "").includes(search);

    return matchesFilters && matchesSearch;
  });

  /* ================= PAGINATION ================= */
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="admin-user-list-page">
      <Navbar />

      <div className="userlist-container">
        <div className="userlist-header">
          <h2>All Registered Users</h2>

          <input
            type="text"
            placeholder="Search by name, year, city..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="search-input"
          />
        </div>

        {/* ================= FILTERS ================= */}
        <div className="filters">

          {/* YEAR */}
          <select
            value={filters.year}
            onChange={(e) => {
              setFilters({ ...filters, year: e.target.value });
              setCurrentPage(1);
            }}
          >
            <option value="">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          {/* CITY */}
          <select
            value={filters.city}
            onChange={(e) => {
              setFilters({ ...filters, city: e.target.value });
              setCurrentPage(1);
            }}
          >
            <option value="">All Cities</option>
            {allCities.map((city) => (
              <option key={city.name} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>

          {/* BRANCH */}
          <select
            value={filters.branch}
            onChange={(e) => {
              setFilters({ ...filters, branch: e.target.value });
              setCurrentPage(1);
            }}
          >
            <option value="">All Branches</option>
            {branches.map((branch) => (
              <option key={branch} value={branch}>
                {branch}
              </option>
            ))}
          </select>

        </div>

        {/* ================= TABLE ================= */}
        <div className="table-wrapper">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Year</th>
                <th>City</th>
                <th>Branch</th>
                <th>Company</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.graduationYear || "-"}</td>
                  <td>{u.city || "-"}</td>
                  <td>{u.jobRole || "-"}</td>
                  <td>{u.company || "-"}</td>
                </tr>
              ))}

              {currentUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="no-data">
                    No matching users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* ================= PAGINATION ================= */}
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                className={`page-btn ${
                  currentPage === index + 1 ? "active-page" : ""
                }`}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminUserList;
