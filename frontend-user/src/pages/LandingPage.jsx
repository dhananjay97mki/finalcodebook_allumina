import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/posts")
      .then(res => setPosts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundImage: "url('/priyadarshini_side2.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundAttachment: "fixed"
      }}
    >

    {/* ================= HERO SECTION ================= */}
<section
  className="relative text-center py-28 px-4 bg-white/80 backdrop-blur-sm"
>

  {/* LEFT COLLEGE LOGO (ROUND + BIGGER) */}
  {/* TOP LOGO BAR */}
<div
  style={{
    position: "absolute",
    top: "30px",   // 👈 Pehle agar 60px ya 80px tha to kam karo
    left: 0,
    right: 0,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 60px",
    zIndex: 5
  }}
>
  {/* College Logo */}
  <img
    src="/priyadharshni_bhagawati_logo.jpg"
    alt="College Logo"
    style={{
      width: "130px",
      height: "130px",
      borderRadius: "50%",
      objectFit: "cover"
    }}
  />

  {/* NAAC Logo */}
  <img
    src="/NAAC-Logo.jpg"
    alt="NAAC Logo"
    style={{
      width: "200px",
      height: "auto"
    }}
  />
</div>

  {/* CENTER CONTENT */}
<div style={{ marginTop: "220px" }}>   {/* 👈 Yaha se niche gaya */}

  <h1
    style={{
      color: "#0d7ffa",
      fontSize: "36px",
      fontWeight: "bold",
      marginBottom: "12px"
    }}
  >
    Priyadarshini Bhagwati Alumni
  </h1>

  <h2
    style={{
      color: "#5f8ee4",
      fontSize: "16px",
      fontWeight: "600",
      marginBottom: "25px"
    }}
  >
    Connecting Alumni and Students • Building Strong Networks
  </h2>

  {/* JOIN BUTTON WRAPPER */}
<div
  style={{
    display: "inline-block",
    backgroundColor: "#ffffff",
    padding: "20px 30px",
    borderRadius: "16px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.25)",
    marginTop: "20px"
  }}
>
  <Link
    to="/signup"
    className="join-btn"
  >
    Join Network 🚀
  </Link>
</div>


</div>


</section>



      {/* ===== SPACE ===== */}
      <div style={{ height: "120px" }}></div>

      {/* ================= OUR LEADERS ================= */}
      <section
        style={{
          backgroundImage: "url('/leaders_bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          padding: "90px 20px"
        }}
      >
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.85)"
          }}
        ></div>

        <div style={{ position: "relative", zIndex: 2 }}>
          <h2
            style={{
              textAlign: "center",
              color: "#fff",
              fontSize: "34px",
              fontWeight: "bold",
              marginBottom: "10px"
            }}
          >
            OUR LEADERS
          </h2>

          <div
            style={{
              width: "80px",
              height: "4px",
              backgroundColor: "red",
              margin: "0 auto 60px"
            }}
          ></div>

          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1px 1fr 1px 1fr",
              alignItems: "center",
              color: "#fff"
            }}
          >
            {/* Leader 1 */}
            <div style={{ textAlign: "center", padding: "0 20px" }}>
              <img
                src="/sir2.jpg"
                alt="Leader 1"
                style={{
                  width: "180px",
                  height: "240px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginBottom: "15px",
                  border: "3px solid #666"
                }}
              />
              <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>
                Dr. Satish Chaturvedi
              </h3>
              <p style={{ color: "#d1d5db" }}>Chairman</p>
            </div>

            <div style={{ height: "230px", backgroundColor: "#555" }}></div>

            {/* Leader 2 */}
            <div style={{ textAlign: "center", padding: "0 20px" }}>
              <img
                src="/maam3.jpg"
                alt="Leader 2"
                style={{
                  width: "180px",
                  height: "240px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginBottom: "15px",
                  border: "3px solid #666"
                }}
              />
              <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>
                Smt. Abha Chaturvedi
              </h3>
              <p style={{ color: "#d1d5db" }}>Secretary</p>
            </div>

            <div style={{ height: "230px", backgroundColor: "#555" }}></div>

            {/* Leader 3 */}
            <div style={{ textAlign: "center", padding: "0 20px" }}>
              <img
                src="/principle1.jpg"
                alt="Leader 3"
                style={{
                  width: "180px",
                  height: "240px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginBottom: "15px",
                  border: "3px solid #666"
                }}
              />
              <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>
                Dr. A. M. Shende
              </h3>
              <p style={{ color: "#d1d5db" }}>Principal</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section style={{ backgroundColor: "#222", padding: "60px 20px" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1px 1fr 1px 1fr",
            alignItems: "center",
            color: "#fff"
          }}
        >
          {/* Address */}
          <div style={{ textAlign: "center", padding: "0 20px" }}>
            <h3 style={{ fontSize: "22px", marginBottom: "16px" }}>Address</h3>
            <p style={{ color: "#d1d5db", fontSize: "14px", lineHeight: "1.6" }}>
              Campus-1: HARPUR NAGAR, UMRED ROAD,<br />
              NAGPUR – 440024 (MAHARASHTRA)
            </p>
            <p style={{ color: "#d1d5db", fontSize: "14px", marginTop: "12px" }}>
              Campus-2: 846, NEW NANDANVAN LAYOUT,<br />
              NAGPUR – 440024 (MAHARASHTRA)
            </p>
          </div>

          <div style={{ height: "140px", backgroundColor: "#555" }}></div>

          {/* Phone */}
          <div style={{ textAlign: "center", padding: "0 20px" }}>
            <h3 style={{ fontSize: "22px", marginBottom: "16px" }}>
              Phone Number
            </h3>
            <p style={{ color: "#d1d5db" }}>
              Phone : +91 - 712 - 2710281
            </p>
            <p style={{ color: "#d1d5db", marginTop: "10px" }}>
              Fax : +91 - 712 - 2710283
            </p>
          </div>

          <div style={{ height: "140px", backgroundColor: "#555" }}></div>

          {/* Email */}
          <div style={{ textAlign: "center", padding: "0 20px" }}>
            <h3 style={{ fontSize: "22px", marginBottom: "16px" }}>
              Email Address
            </h3>
            <p style={{ color: "#d1d5db" }}>principalpbcoe@gmail.com</p>
            <p style={{ color: "#d1d5db", marginTop: "10px" }}>
              www.pbcoe.edu.in
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
