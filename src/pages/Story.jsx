import React, { useState } from "react";

const StoryPage = () => {
  const stats = [
    { label: "Year Exp.", value: "1+", icon: "⏳" },
    { label: "Projects", value: "15+", icon: "🚀" },
    { label: "Commitment", value: "100%", icon: "🎯" }
  ];

  const techStack = [
    { name: "React", color: "#61DAFB" },
    { name: "Next.js", color: "#fff" },
    { name: "Node.js", color: "#339933" },
    { name: "MongoDB", color: "#47A248" },
    { name: "TypeScript", color: "#3178C6" },
    { name: "Tailwind", color: "#06B6D4" }
  ];

  return (
    <div style={{ 
      backgroundColor: "#fcfcfd", 
      color: "#0f172a", 
      minHeight: "100vh", 
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      padding: "80px 20px",
      backgroundImage: "radial-gradient(circle at top right, #e0e7ff 0%, transparent 40%), radial-gradient(circle at bottom left, #faf5ff 0%, transparent 40%)"
    }}>
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .bento-card {
          animation: slideIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: default;
        }
        .bento-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px -12px rgba(0,0,0,0.1);
        }
        .tech-tag {
          transition: all 0.3s ease;
        }
        .tech-tag:hover {
          background: rgba(99, 102, 241, 0.2) !important;
          border-color: #6366f1 !important;
          transform: scale(1.05);
        }
      `}</style>

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        
        {/* Header Branding */}
        <header style={{ marginBottom: "60px", textAlign: "left" }}>
          <div style={{ 
            fontSize: "12px", 
            fontWeight: "800", 
            color: "#6366f1", 
            letterSpacing: "4px", 
            textTransform: "uppercase",
            marginBottom: "12px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            <span style={{ width: "30px", height: "2px", background: "#6366f1" }}></span>
            Digital Architect
          </div>
          <h1 style={{ fontSize: "clamp(40px, 6vw, 64px)", fontWeight: "900", margin: 0, letterSpacing: "-3px", lineHeight: 1 }}>
            Tanzila <span style={{ color: "#6366f1" }}>Farooq.</span>
          </h1>
        </header>

        {/* Bento Grid Layout */}
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(12, 1fr)", 
          gridAutoRows: "minmax(160px, auto)",
          gap: "24px" 
        }}>
          
          {/* Main About Card */}
          <div className="bento-card" style={{ 
            gridColumn: "span 8", 
            gridRow: "span 2",
            background: "#ffffff",
            borderRadius: "32px",
            padding: "48px",
            border: "1px solid #f1f5f9",
            boxShadow: "0 10px 30px -10px rgba(0,0,0,0.04)"
          }}>
            <h3 style={{ fontSize: "32px", fontWeight: "800", marginBottom: "24px", letterSpacing: "-1px" }}>Crafting Digital Soul.</h3>
            <p style={{ fontSize: "19px", lineHeight: "1.7", color: "#475569", fontWeight: "400" }}>
              Based in Faisalabad, I specialize in building <b>robust web infrastructures</b> using the MERN ecosystem. 
              My focus is on the intersection of <b>performance</b> and <b>aesthetics</b>, ensuring every pixel serves a purpose.
            </p>
            <div style={{ display: "flex", gap: "20px", marginTop: "40px" }}>
              {stats.map(s => (
                <div key={s.label} style={{ background: "#f8fafc", padding: "20px", borderRadius: "24px", flex: 1 }}>
                  <div style={{ fontSize: "28px", fontWeight: "900", color: "#0f172a" }}>{s.value}</div>
                  <div style={{ fontSize: "12px", color: "#64748b", fontWeight: "700", textTransform: "uppercase" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Card */}
          <div className="bento-card" style={{ 
            gridColumn: "span 4", 
            gridRow: "span 1",
            background: "#0f172a", 
            borderRadius: "32px", 
            padding: "32px",
            color: "#fff",
            position: "relative",
            overflow: "hidden"
          }}>
            <h4 style={{ fontSize: "13px", color: "#818cf8", marginBottom: "20px", fontWeight: "700", textTransform: "uppercase" }}>Stack</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {techStack.map(t => (
                <span key={t.name} className="tech-tag" style={{ 
                  background: "rgba(255,255,255,0.08)", 
                  padding: "8px 16px", 
                  borderRadius: "100px", 
                  fontSize: "13px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  cursor: "default"
                }}>{t.name}</span>
              ))}
            </div>
          </div>

          {/* Education Card */}
          <div className="bento-card" style={{ 
            gridColumn: "span 4", 
            background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)", 
            borderRadius: "32px", 
            padding: "32px",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center"
          }}>
            <span style={{ fontSize: "32px", marginBottom: "12px" }}>🎓</span>
            <h4 style={{ margin: 0, fontSize: "22px", fontWeight: "800" }}>BSCS Graduate</h4>
            <p style={{ opacity: 0.9, fontSize: "14px", margin: "4px 0 0 0" }}>GCUF • Class of 2024</p>
          </div>

          {/* Experience Timeline Card */}
          <div className="bento-card" style={{ 
            gridColumn: "span 12", 
            background: "#fff", 
            borderRadius: "32px", 
            padding: "40px",
            border: "1px solid #f1f5f9",
            boxShadow: "0 10px 30px -10px rgba(0,0,0,0.04)"
          }}>
            <div style={{ marginBottom: "32px" }}>
              <h3 style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>The Trajectory</h3>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "30px" }}>
              {[
                { title: "MERN Engineer", company: "TechHub Center", date: "Present", desc: "Building scalable ERP solutions." },
                { title: "Full Stack Dev", company: "Digital Solutions", date: "2025", desc: "Focusing on Next.js optimization." },
                { title: "Junior Developer", company: "TechTornix", date: "2024", desc: "Started the journey with core JS." }
              ].map((exp, i) => (
                <div key={i} style={{ position: "relative", paddingLeft: "24px", borderLeft: "2px solid #e2e8f0" }}>
                  <div style={{ 
                    position: "absolute", 
                    left: "-7px", 
                    top: "0", 
                    width: "12px", 
                    height: "12px", 
                    background: i === 0 ? "#6366f1" : "#cbd5e1", 
                    borderRadius: "50%",
                    border: "3px solid #fff"
                  }} />
                  <h4 style={{ margin: "0 0 4px 0", fontSize: "18px", fontWeight: "700" }}>{exp.title}</h4>
                  <p style={{ margin: 0, color: "#6366f1", fontWeight: "700", fontSize: "14px" }}>{exp.company}</p>
                  <p style={{ fontSize: "14px", color: "#64748b", marginTop: "8px", lineHeight: "1.5" }}>{exp.desc}</p>
                  <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "12px", fontWeight: "600" }}>{exp.date}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Action */}
        <footer style={{ marginTop: "60px", textAlign: "center" }}>
           <button style={{ 
              background: "#0f172a", 
              color: "#fff", 
              padding: "20px 48px", 
              borderRadius: "100px", 
              border: "none",
              fontSize: "16px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              boxShadow: "0 20px 40px -10px rgba(15, 23, 42, 0.3)"
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05) translateY(-5px)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1) translateY(0)"}
            >
              Start a Conversation ⚡
            </button>
        </footer>
      </div>
    </div>
  );
};

export default StoryPage;