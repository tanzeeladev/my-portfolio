import React, { useState } from "react";

const allProjects = [
  {
    id: "01",
    title: "SmartHire",
    ext: "AI",
    desc: "Next-gen recruitment platform using LLMs to score talent accurately.",
    color: "#6366f1",
    bg: "#f5f3ff",
    tags: ["OpenAI", "MERN", "Automation"],
    url: "https://github.com/tanzeeladev/smarthire-ai"
  },
  {
    id: "02",
    title: "Shop",
    ext: "Flow",
    desc: "A massive multi-vendor architecture designed for zero-latency shopping.",
    color: "#10b981",
    bg: "#f0fdf4",
    tags: ["Next.js", "Stripe", "Scalability"],
    url: "https://github.com/tanzeeladev/shopflow"
  },
  {
    id: "03",
    title: "Cloud",
    ext: "ERP",
    desc: "High-performance enterprise resource planning with real-time analytics.",
    color: "#f59e0b",
    bg: "#fffbeb",
    tags: ["AWS", "PostgreSQL", "Node.js"],
    url: "https://github.com/tanzeeladev/cloud-erp"
  },
  // Extra Projects jo "See More" par show honge
  {
    id: "04",
    title: "Eco",
    ext: "Track",
    desc: "Sustainability dashboard for tracking carbon footprints in real-time.",
    color: "#0ea5e9",
    bg: "#f0f9ff",
    tags: ["React", "D3.js", "Firebase"],
    url: "#"
  },
  {
    id: "05",
    title: "Health",
    ext: "Sync",
    desc: "Patient management system with encrypted medical records storage.",
    color: "#ec4899",
    bg: "#fdf2f8",
    tags: ["MERN", "WebRTC", "Redis"],
    url: "#"
  }
];

const ProjectsPage = () => {
  const [hovered, setHovered] = useState(null);
  const [visibleCount, setVisibleCount] = useState(3); // Shuru mein 3 projects dikhenge

  const handleProjectClick = (url) => {
    if (url && url !== "#") window.open(url, "_blank");
  };

  const showMore = () => {
    setVisibleCount(prev => prev + 2); // Click karne par 2 mazeed dikhenge
  };

  return (
    <div style={{ 
      backgroundColor: "#ffffff", 
      color: "#111", 
      minHeight: "100vh", 
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      display: "flex",
      overflowX: "hidden",
      position: "relative"
    }}>
      
      {/* Background Tint Reveal */}
      <div style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        background: hovered !== null ? allProjects[hovered].bg : "transparent",
        transition: "background 0.6s ease",
        zIndex: 0,
        pointerEvents: "none"
      }} />

      <div style={{ 
        width: "100%", 
        maxWidth: "1200px", 
        margin: "0 auto", 
        padding: "60px 40px",
        zIndex: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}>
        
        <div style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "12px", fontWeight: "800", letterSpacing: "4px", color: "#999", textTransform: "uppercase" }}>
            Selected Projects
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {allProjects.slice(0, visibleCount).map((proj, i) => (
            <div
              key={proj.id}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleProjectClick(proj.url)}
              style={{
                padding: "50px 0",
                borderBottom: "1px solid #eee",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transition: "all 0.4s ease",
                opacity: hovered === null || hovered === i ? 1 : 0.2,
                cursor: "pointer",
                position: "relative"
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: "30px" }}>
                <span style={{ 
                  fontSize: "16px", 
                  fontFamily: "monospace", 
                  fontWeight: "700",
                  color: hovered === i ? proj.color : "#ccc",
                  transition: "0.3s"
                }}>
                  {proj.id}
                </span>
                <h3 style={{ 
                  fontSize: "clamp(30px, 6vw, 85px)", 
                  fontWeight: "900", 
                  margin: 0,
                  letterSpacing: "-3px",
                  lineHeight: "0.9",
                  color: hovered === i ? "#000" : "#e5e5e5",
                  transition: "0.4s"
                }}>
                  {proj.title}<span style={{ 
                    color: hovered === i ? proj.color : "transparent", 
                    WebkitTextStroke: hovered === i ? "0px" : "1px #ddd" 
                  }}>{proj.ext}</span>
                </h3>
              </div>

              <div style={{ 
                width: "380px",
                opacity: hovered === i ? 1 : 0,
                transform: hovered === i ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                pointerEvents: "none",
                textAlign: "right"
              }}>
                <p style={{ fontSize: "16px", color: "#666", lineHeight: "1.6", marginBottom: "15px", fontWeight: "500" }}>
                  {proj.desc}
                </p>
                <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                  {proj.tags.map(tag => (
                    <span key={tag} style={{ fontSize: "10px", background: "#fff", border: "1px solid #eee", padding: "5px 12px", borderRadius: "20px", color: "#888", fontWeight: "700" }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                border: hovered === i ? `2px solid ${proj.color}` : "1px solid #eee",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                color: hovered === i ? proj.color : "#ddd",
                transform: hovered === i ? "rotate(-45deg)" : "none",
                transition: "0.4s",
                marginLeft: "40px"
              }}>
                →
              </div>
            </div>
          ))}
        </div>

        {/* See More Button */}
        {visibleCount < allProjects.length && (
          <div style={{ marginTop: "60px", textAlign: "center" }}>
            <button 
              onClick={showMore}
              style={{
                background: "#111",
                color: "#fff",
                border: "none",
                padding: "20px 60px",
                borderRadius: "100px",
                fontSize: "15px",
                fontWeight: "700",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.background = "#000";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.background = "#111";
              }}
            >
              See More Projects ↓
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;