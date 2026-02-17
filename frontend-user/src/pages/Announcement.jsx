import React, { useEffect, useState } from "react";
import axios from "axios";

const Announcement = () => {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("userToken");

      const res = await axios.get("http://localhost:5000/api/posts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPosts(res.data);
    } catch (err) {
      console.error(err);
      alert("Unauthorized access. Please login again.");
    }
  };

  const filteredPosts =
    filter === "all"
      ? posts
      : posts.filter((p) => p.type === filter);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/priyadarshini_side1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      {/* DARK OVERLAY */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.65)",
          zIndex: 1,
        }}
      />

      {/* CONTENT */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1200px",
          margin: "auto",
          padding: "60px 20px",
          color: "#fff",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
          Announcements & Updates
        </h1>

        {/* FILTER BUTTONS */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <button onClick={() => setFilter("all")} style={btnStyle}>
            All
          </button>
          <button onClick={() => setFilter("job")} style={btnStyle}>
            Jobs & Internship
          </button>
          <button onClick={() => setFilter("announcement")} style={btnStyle}>
            Announcements & Events
          </button>
        </div>

        {/* POSTS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {filteredPosts.map((post) => (
            <div
              key={post._id}
              style={{
                background: "#fff",
                color: "#111",
                borderRadius: "10px",
                padding: "18px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
              }}
            >
              {post.image && (
                <img
                  src={post.image}
                  alt={post.title}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "10px",
                  }}
                />
              )}

              <h3>{post.title}</h3>
              <p>{post.content}</p>

              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  display: "inline-block",
                  marginTop: "8px",
                }}
              >
                {post.type.toUpperCase()}
              </span>
            </div>
          ))}

          {filteredPosts.length === 0 && (
            <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
              No posts available
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

/* BUTTON STYLE */
const btnStyle = {
  margin: "0 6px",
  padding: "10px 18px",
  background: "rgba(255,255,255,0.2)",
  color: "#fff",
  border: "1px solid rgba(255,255,255,0.4)",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
};

export default Announcement;
