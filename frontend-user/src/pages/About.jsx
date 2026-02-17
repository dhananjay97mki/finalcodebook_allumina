import React from "react";

/* =========================
   MENTORS
========================= */

const mentors = [
  {
    name: "Dr. A. M. Shende",
    title: "Head of Department (Mentor)",
    about:
      "Dr. A. M. Shende has guided the development of Alumina with strategic direction and academic mentorship. His leadership and vision have played a vital role in shaping this alumni platform.",
  },
  {
    name: "Professor Mentor 1",
    title: "Project Mentor",
    about:
      "Provided continuous academic guidance, reviewed system architecture, and ensured technical standards were maintained throughout the development process.",
  },
  {
    name: "Professor Mentor 2",
    title: "Project Mentor",
    about:
      "Assisted in research structuring, documentation refinement, and evaluation of implementation strategies for system scalability and reliability.",
  },
];

/* =========================
   DEVELOPERS
========================= */

const developers = [
  {
    name: "Dhananjay Bhao Moundekar",
    role: "Full Stack MERN Developer & Data Scientist",
    about:
      "Full stack developer specialized in MERN stack. Focused on scalable backend architecture, API development and authentication systems.",
    work:
      "Developed complete MERN architecture including Backend, Middleware, APIs, Routes, Authentication, Data Processing, Mail System and Live Map System integration.",
    portfolio:
      "https://dhananjay-my-portfolio.netlify.app",
  },
  {
    name: "Purva Mandgaonkar",
    role: "Django Backend Developer & Data Scientist",
    about:
      "Backend developer working with Django & Python. Strong interest in data science and scalable web systems.",
    work:
      "Implemented backend modules using Django, built data processing systems, mail integrations and map-based features.",
    portfolio:
      "https://sites.google.com/view/purva-mandgaonkar-portfolio/home",
  },
  {
    name: "Danish Shakil Sheikh",
    role: "Team Member",
    about:
      "Contributed in discussions and supported project coordination activities.",
    work:
      "Participated in collaborative development and planning stages of the project.",
    portfolio: "",
  },
  {
    name: "Palak Manoj Belbanshi",
    role: "Documentation & Research",
    about:
      "Focused on academic structuring and research presentation of the project.",
    work:
      "Prepared research paper documentation and academic reporting.",
    portfolio: "",
  },
  {
    name: "Lucky Gedam",
    role: "AI Model Contributor",
    about:
      "Interested in system reliability and AI architecture concepts.",
    work:
      "Worked on Parallel Fail-Safe Model and contributed to system robustness strategy.",
    portfolio: "",
  },
];

const About = () => {
  return (
    <div style={{ background: "#0f0f0f", minHeight: "100vh", color: "#fff" }}>

      {/* HERO */}
      <section style={{ padding: "100px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "42px" }}>About Our Team</h1>
        <p style={{ maxWidth: "700px", margin: "20px auto", opacity: 0.75 }}>
          Alumina is built with the vision of strengthening alumni–student
          connections through technology, innovation, and mentorship.
        </p>
      </section>

      {/* ================= MENTORS SECTION ================= */}
      <section style={{ padding: "60px 20px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "40px", color: "#fb923c" }}>
          Our Mentors
        </h2>

        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {mentors.map((mentor, index) => (
            <div
              key={index}
              style={{
                background: "#fff7ed",
                borderRadius: "25px",
                padding: "40px",
                marginBottom: "40px",
                display: "flex",
                gap: "40px",
                color: "#000",
              }}
            >
              {/* LEFT */}
              <div style={{ width: "250px", textAlign: "center" }}>
                <div
                  style={{
                    width: "180px",
                    height: "220px",
                    borderRadius: "40px",
                    background: "#fdba74",
                    margin: "0 auto 20px auto",
                  }}
                ></div>

                <h2 style={{ margin: "10px 0 5px 0", fontSize: "24px" }}>
                  {mentor.name}
                </h2>

                <p style={{ color: "#ea580c", fontWeight: "bold" }}>
                  {mentor.title}
                </p>
              </div>

              {/* RIGHT */}
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    background: "#fed7aa",
                    borderRadius: "25px",
                    padding: "25px",
                  }}
                >
                  <h3 style={{ color: "#c2410c" }}>About</h3>
                  <p style={{ marginTop: "10px", opacity: 0.85 }}>
                    {mentor.about}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= DEVELOPERS SECTION ================= */}
      <section style={{ padding: "60px 20px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "40px" }}>
          Development Team
        </h2>

        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {developers.map((dev, index) => (
            <div
              key={index}
              style={{
                background: "#f3f4f6",
                borderRadius: "25px",
                padding: "40px",
                marginBottom: "40px",
                display: "flex",
                gap: "40px",
                color: "#000",
              }}
            >
              {/* LEFT */}
              <div style={{ width: "250px", textAlign: "center" }}>
                <div
                  style={{
                    width: "180px",
                    height: "220px",
                    borderRadius: "40px",
                    background: "#d1d5db",
                    margin: "0 auto 20px auto",
                  }}
                ></div>

                <h2 style={{ margin: "10px 0 5px 0", fontSize: "24px" }}>
                  {dev.name}
                </h2>

                <p style={{ opacity: 0.7 }}>{dev.role}</p>
              </div>

              {/* RIGHT */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "25px" }}>
                <div
                  style={{
                    background: "#e5e7eb",
                    borderRadius: "25px",
                    padding: "25px",
                  }}
                >
                  <h3>About</h3>
                  <p style={{ marginTop: "10px", opacity: 0.85 }}>
                    {dev.about}
                  </p>

                  {dev.portfolio && (
                    <a
                      href={dev.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-block",
                        marginTop: "20px",
                        padding: "8px 22px",
                        background: "#3b82f6",
                        color: "#fff",
                        borderRadius: "30px",
                        textDecoration: "none",
                      }}
                    >
                      Portfolio Link
                    </a>
                  )}
                </div>

                <div
                  style={{
                    background: "#e5e7eb",
                    borderRadius: "25px",
                    padding: "25px",
                  }}
                >
                  <h3>Work at Project</h3>
                  <p style={{ marginTop: "10px", opacity: 0.85 }}>
                    {dev.work}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
