import React, { useState } from "react";

const skills = [
  {
    title: "Frontend Development",
    desc: "Fast, SEO-friendly UIs with React, Next.js, and Tailwind CSS — built for performance and scale.",
    tags: ["React", "Next.js", "Tailwind"],
    accent: "#6366f1",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    title: "Backend Systems",
    desc: "Secure server-side logic and REST APIs built with Node.js and Express — clean and maintainable.",
    tags: ["Node.js", "Express", "REST"],
    accent: "#a855f7",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    title: "Database Architecture",
    desc: "Scalable MongoDB schemas and PostgreSQL relational data management for complex applications.",
    tags: ["MongoDB", "PostgreSQL", "MySQL"],
    accent: "#22c55e",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" /><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    ),
  },
  {
    title: "Startup MVP Builder",
    desc: "Rapid prototyping from idea to launch using the MERN stack — get to market fast.",
    tags: ["MERN", "MVP", "Scaling"],
    accent: "#f59e0b",
    featured: true,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: "FYP Consultancy",
    desc: "End-to-end support for Computer Science students — from system design to final documentation.",
    tags: ["System Design", "Docs", "Mentorship"],
    accent: "#ec4899",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
];

const ExpertisePage = () => {
  return (
    <section style={{ padding: "80px 0", maxWidth: "1200px", margin: "0 auto", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      
      {/* Header Section */}
      <div style={{ textAlign: "center", marginBottom: "60px", padding: "0 20px" }}>
        <span style={{
          fontSize: "12px",
          fontWeight: "800",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: "#6366f1",
          background: "#f5f3ff",
          padding: "8px 20px",
          borderRadius: "100px",
          display: "inline-block"
        }}>
          SERVICES
        </span>

        {/* Fixed Heading with proper word spacing */}
        <h2 style={{
          fontSize: "clamp(36px, 6vw, 56px)",
          fontWeight: "900",
          color: "#0f172a",
          marginTop: "24px",
          letterSpacing: "-0.03em", // Tight but not overlapping
          lineHeight: "1.1",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          columnGap: "18px", // Explicit space between words
          rowGap: "10px"
        }}>
          <span>What I Can</span>
          <span style={{ 
            background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Do For You
          </span>
        </h2>
      </div>

      {/* Grid Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "30px",
        padding: "0 20px"
      }}>
        {skills.map((skill, i) => (
          <SkillCard key={i} skill={skill} />
        ))}
      </div>
    </section>
  );
};

const SkillCard = ({ skill }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: "#ffffff",
        borderRadius: "32px",
        padding: "45px",
        border: "1px solid #f1f5f9",
        boxShadow: isHovered 
          ? `0 30px 60px -15px ${skill.accent}25` 
          : "0 10px 40px -15px rgba(0,0,0,0.04)",
        transform: isHovered ? "translateY(-12px)" : "translateY(0)",
        transition: "all 0.5s cubic-bezier(0.2, 1, 0.3, 1)",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* Hover Decoration */}
      <div style={{
        position: "absolute",
        top: "-30px",
        right: "-30px",
        width: "140px",
        height: "140px",
        background: skill.accent,
        opacity: isHovered ? 0.08 : 0,
        borderRadius: "50%",
        transition: "0.5s ease",
        zIndex: 0
      }} />

      {/* Icon Box */}
      <div style={{
        width: "64px",
        height: "64px",
        borderRadius: "20px",
        background: isHovered ? skill.accent : "#f8fafc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: isHovered ? "#ffffff" : skill.accent,
        marginBottom: "30px",
        transition: "0.4s",
        zIndex: 1,
        position: "relative"
      }}>
        {skill.icon}
      </div>

      <h3 style={{
        fontSize: "24px",
        fontWeight: "800",
        color: "#0f172a",
        marginBottom: "16px",
        letterSpacing: "-0.5px",
        zIndex: 1,
        position: "relative"
      }}>
        {skill.title}
      </h3>

      <p style={{
        fontSize: "16px",
        color: "#64748b",
        lineHeight: "1.7",
        marginBottom: "28px",
        zIndex: 1,
        position: "relative"
      }}>
        {skill.desc}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", zIndex: 1, position: "relative" }}>
        {skill.tags.map((tag) => (
          <span key={tag} style={{
            fontSize: "12px",
            fontWeight: "700",
            padding: "8px 16px",
            background: isHovered ? "#0f172a" : "#f1f5f9",
            color: isHovered ? "#ffffff" : "#475569",
            borderRadius: "100px",
            transition: "0.3s"
          }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ExpertisePage;