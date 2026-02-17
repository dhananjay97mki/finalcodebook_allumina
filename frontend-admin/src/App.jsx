import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import PostManager from "./pages/PostManager";
import Mail from "./pages/Mail";
import AdminMap from "./pages/AdminMap";
import AdminUserList from "./pages/AdminUserList";
import AdminRequests from "./pages/AdminRequests";   // ✅ NEW IMPORT

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminLogin />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/posts" element={<PostManager />} />
        <Route path="/mail" element={<Mail />} />

        {/* 🗺️ MAP */}
        <Route path="/admin/map" element={<AdminMap />} />

        {/* 📋 LIST PAGE */}
        <Route path="/admin/list" element={<AdminUserList />} />

        {/* 🔔 REQUESTS PAGE */}
        <Route path="/admin/requests" element={<AdminRequests />} />  {/* ✅ NEW ROUTE */}

      </Routes>
    </Router>
  );
}

export default App;
