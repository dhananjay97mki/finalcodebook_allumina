const OurLeaders = () => {
  return (
    <section
      style={{
        background: "#111",
        padding: "80px 20px",
        color: "#fff",
      }}
    >
      <h2 style={{ textAlign: "center", fontSize: "34px" }}>
        OUR LEADERS
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginTop: "50px",
          flexWrap: "wrap",
        }}
      >
        {[
          { name: "Dr. Satish Chaturvedi", role: "Chairman", img: "/sir2.jpg" },
          { name: "Smt. Abha Chaturvedi", role: "Secretary", img: "/maam3.jpg" },
          { name: "Dr. A. M. Shende", role: "Principal", img: "/principle1.jpg" },
        ].map((l, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <img
              src={l.img}
              alt={l.name}
              style={{
                width: "180px",
                height: "240px",
                objectFit: "cover",
                borderRadius: "10px",
                border: "3px solid #555",
              }}
            />
            <h3 style={{ marginTop: "12px" }}>{l.name}</h3>
            <p style={{ opacity: 0.7 }}>{l.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurLeaders;
