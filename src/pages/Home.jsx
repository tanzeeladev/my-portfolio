import React from "react";

// --- Custom Premium SVG Icons ---
const StartupIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/><path d="m9.01 16.5 2.08 2.08"/><path d="m12.91 18.58 2.08-2.08"/><path d="m12 10 4 4"/>
  </svg>
);

const FYPIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/>
  </svg>
);

const MERNIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20"/><path d="m4.93 4.93 14.14 14.14"/><path d="M2 12h20"/><path d="m4.93 19.07 14.14-14.14"/>
  </svg>
);

const HomePage = ({ setActivePage }) => {
  return (
    <section style={{ padding: "80px 0", position: "relative", overflow: "hidden", maxWidth: "1200px", margin: "0 auto" }}>
      
      <style>{`
        @keyframes revealText {
          from { clip-path: inset(0 100% 0 0); transform: translateY(10px); }
          to { clip-path: inset(0 0 0 0); transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Essential Fix for Flip Animation */
        @keyframes verticalFlip {
          0%, 25% { transform: translateY(0); }               /* businesses */
          45%, 70% { transform: translateY(-33.33%); }        /* startups */
          90%, 100% { transform: translateY(-66.66%); }       /* businesses (loop) */
        }

        .vertical-anim-wrapper {
          display: inline-block;
          height: 90px; /* Fixed height for consistency */
          overflow: hidden;
          vertical-align: top;
          margin-left: 15px;
        }

        .vertical-flip-content {
          display: flex;
          flex-direction: column;
          animation: verticalFlip 5s cubic-bezier(0.76, 0, 0.24, 1) infinite;
        }

        .flip-item {
          height: 90px; /* Same as wrapper */
          display: flex;
          align-items: center;
          white-space: nowrap;
          color: #111827;
        }

        .animate-reveal { animation: revealText 1.4s cubic-bezier(0.19, 1, 0.22, 1) forwards; }
        .animate-fade { animation: fadeInUp 1s cubic-bezier(0.25, 1, 0.5, 1) forwards; opacity: 0; }
        .delay-1 { animation-delay: 0.3s; }
        .delay-2 { animation-delay: 0.5s; }
        .delay-3 { animation-delay: 0.7s; }
        
        .hero-title {
          font-size: clamp(45px, 8vw, 82px);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -3px;
          margin-bottom: 24px;
          color: #111827;
        }

        .accent-text {
          background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(12px);
          border: 1px solid #f1f5f9;
          padding: 40px;
          border-radius: 35px;
          transition: all 0.5s cubic-bezier(0.2, 1, 0.3, 1);
          position: relative;
        }

        .feature-card:hover {
          transform: scale(1.03) translateY(-10px);
          background: #ffffff;
          border-color: #6366f1;
          box-shadow: 0 40px 80px -20px rgba(99, 102, 241, 0.15);
        }

        .btn-primary {
          background: #111827;
          color: #fff;
          padding: 20px 45px;
          border-radius: 18px;
          font-size: 17px;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .btn-secondary {
          background: white;
          color: #111827;
          padding: 20px 45px;
          border-radius: 18px;
          font-size: 17px;
          font-weight: 700;
          border: 1px solid #e2e8f0;
          cursor: pointer;
          transition: 0.3s ease;
        }
      `}</style>

      <div style={{ position: "relative", zIndex: 1, textAlign: "left", display: "flex", flexDirection: "column", gap: "20px" }}>
        
        {/* Badge */}
        <div className="animate-fade" style={{
          background: "linear-gradient(90deg, #f5f3ff, #eff6ff)",
          color: "#6366f1",
          padding: "10px 24px",
          borderRadius: "100px",
          fontSize: "13px",
          fontWeight: "800",
          width: "fit-content",
          border: "1px solid #ddd6fe",
          letterSpacing: "0.5px"
        }}>
         Full Stack MERN Developer | Building Modern Web Apps
        </div>

        {/* Heading with Fixed Vertical Flip */}
        <h1 className="hero-title animate-reveal">
          I build <span className="accent-text">modern web apps</span> <br />
          <div style={{ display: "flex", alignItems: "center" }}>
            <span>for</span>
            <div className="vertical-anim-wrapper">
              <div className="vertical-flip-content">
                <span className="flip-item">businesses</span>
                <span className="flip-item">startups</span>
                <span className="flip-item">businesses</span>
              </div>
            </div>
          </div>
        </h1>

        {/* Subtext */}
        <p className="animate-fade delay-1" style={{
          color: "#4b5563",
          fontSize: "22px",
          maxWidth: "600px",
          lineHeight: "1.6",
          fontWeight: "400",
        }}>
          I help businesses turn ideas into fast, scalable web applications using <b>React & Node.js</b>
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade delay-2" style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
          <button
            onClick={() => setActivePage("projects")}
            className="btn-primary"
            onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-3px)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "translateY(0)"}
          >
            View Portfolio
          </button>
          <button
            onClick={() => setActivePage("contact")}
            className="btn-secondary"
            onMouseOver={(e) => {
                e.currentTarget.style.background = "#f8fafc";
                e.currentTarget.style.boxShadow = "0 0 20px rgba(99, 102, 241, 0.1)";
            }}
            onMouseOut={(e) => {
                e.currentTarget.style.background = "white";
                e.currentTarget.style.boxShadow = "none";
            }}
          >
            Start Project
          </button>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "30px",
        marginTop: "120px",
      }}>
        {[
          { id: "01", h: "Startup Ready", p: "I turn your ideas into production-ready web apps quickly and efficiently.", i: <StartupIcon /> },
          { id: "02", h: "Custom Web Apps", p: "I build tailored web applications based on your business needs.", i: <FYPIcon /> },
          { id: "03", h: "Fast & Scalable", p: "High-performance web apps built for speed, scalability, and growth.", i: <MERNIcon /> },
        ].map((item, idx) => (
          <div key={idx} className={`feature-card animate-fade delay-3`}>
            <span style={{ position: "absolute", top: "40px", right: "40px", fontSize: "14px", fontWeight: "800", color: "#e5e7eb", fontFamily: "monospace" }}>{item.id}</span>
            
            <div style={{ 
              marginBottom: "30px", 
              background: "#f8fafc", 
              width: "75px", 
              height: "75px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              borderRadius: "22px",
            }}>
              {item.i}
            </div>
            <h3 style={{ fontSize: "26px", color: "#111827", marginBottom: "15px", fontWeight: "900", letterSpacing: "-1px" }}>
              {item.h}
            </h3>
            <p style={{ color: "#64748b", fontSize: "17px", lineHeight: "1.7" }}>{item.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomePage;