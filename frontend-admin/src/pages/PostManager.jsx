import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import "./PostManager.css";

const PostManager = () => {
  const [posts, setPosts] = useState([]);
  const [showPosts, setShowPosts] = useState(false); // ✅ TOGGLE STATE
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    type: "event",
    image: null,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/");
      return;
    }
    fetchPosts();
  }, [navigate]);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await axios.get(
        "http://localhost:5000/api/posts",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClose = () => {
    navigate("/dashboard");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("adminToken");

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("content", formData.content);
      data.append("type", formData.type);
      if (formData.image) data.append("image", formData.image);

      await axios.post("http://localhost:5000/api/posts", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Post created successfully");
      setFormData({
        title: "",
        content: "",
        type: "event",
        image: null,
      });

      fetchPosts();
      setShowPosts(true); // ✅ Automatically show posts after create
    } catch {
      alert("Post creation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    const token = localStorage.getItem("adminToken");

    try {
      await axios.delete(
        `http://localhost:5000/api/posts/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPosts();
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div className="post-page">
      <Navbar />

      <div className="post-container">

        {/* ❌ CLOSE BUTTON */}
        <button className="close-post-page" onClick={handleClose}>
          ×
        </button>

        <h1 className="page-title">Manage Posts</h1>

        {/* CREATE POST */}
        <div className="post-box">
          <h2>Create New Post</h2>

          <form onSubmit={handleSubmit} className="post-form">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Post Title"
              required
            />

            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Post Content"
              required
            />

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="event">Event</option>
              <option value="job">Job / Internship</option>
              <option value="announcement">Announcement</option>
            </select>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  image: e.target.files[0],
                })
              }
            />

            <button type="submit">Create Post</button>
          </form>

          {/* ✅ VIEW / HIDE BUTTON */}
          <button
            className="toggle-posts-btn"
            onClick={() => setShowPosts(!showPosts)}
          >
            {showPosts ? "Hide Posts" : "View / Manage Posts"}
          </button>
        </div>

        {/* POSTS LIST */}
        {showPosts && (
          <div className="post-grid">
            {posts.map((post) => (
              <div key={post._id} className="post-card">
                {post.image && (
                  <img src={post.image} alt={post.title} />
                )}

                <h3>{post.title}</h3>
                <p>{post.content.substring(0, 100)}...</p>

                <div className="post-footer">
                  <span>{post.type}</span>
                  <button onClick={() => handleDelete(post._id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default PostManager;
