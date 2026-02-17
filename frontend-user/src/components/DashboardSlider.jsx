import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    const userData = localStorage.getItem("user");

    // 🔒 AUTH GUARD
    if (!token || !userData) {
      navigate("/login", { replace: true });
      return;
    }

    // 🛡 SAFE JSON PARSE
    let parsedUser;
    try {
      parsedUser = JSON.parse(userData);
    } catch (err) {
      console.error("Invalid user data", err);
      localStorage.clear();
      navigate("/login", { replace: true });
      return;
    }

    setUser(parsedUser);

    // 📦 FETCH POSTS
    axios
      .get("http://localhost:5000/api/posts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setPosts(res.data))
      .catch((err) => console.error("Post fetch error", err));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.replace("/login"); // 🔥 guaranteed redirect
  };

  if (!user) {
    return <div className="mt-20 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen p-10">
      <h1 className="text-2xl font-bold mb-4">
        Welcome, {user.name} 👋
      </h1>

      <button
        onClick={handleLogout}
        className="mb-6 px-4 py-2 bg-red-500 text-white rounded"
      >
        Logout
      </button>

      <h2 className="text-xl font-semibold mb-4">Latest Posts</h2>

      {posts.length === 0 && <p>No posts available</p>}

      <ul className="space-y-3">
        {posts.map((post) => (
          <li
            key={post._id}
            className="p-4 border rounded shadow-sm"
          >
            <h3 className="font-bold">{post.title}</h3>
            <p>{post.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
