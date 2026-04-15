import React, { useState } from "react";

const socials = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/tanzeelafarooq/", icon: "🔗" },
  { label: "GitHub", url: "https://github.com/tanzeeladev", icon: "💻" },
  { label: "WhatsApp", url: "https://wa.me/923025481921", icon: "💬" },
];

const services = ["SaaS MVP Development", "Business Automation", "Enterprise Scalability", "FYP Mentorship"];

const ContactPage = () => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("tanzeelaofficialdev@gmail.com");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section style={{ 
      minHeight: "100vh",
      display: "flex", 
      justifyContent: "center",
      alignItems: "center",
      padding: "60px 20px",
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      backgroundColor: "#f8fafc",
      backgroundImage: `
        radial-gradient(circle at 10% 20%, rgba(99, 102, 241, 0.05) 0%, transparent 50%),
        radial-gradient(circle at 90% 80%, rgba(168, 85, 247, 0.05) 0%, transparent 50%)
      `
    }}>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .contact-container { animation: float 6s ease-in-out infinite; }
        .social-link { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .social-link:hover {
          transform: scale(1.05) translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.1);
        }
        .service-pill {
          background: #f1f5f9;
          padding: 6px 16px;
          border-radius: 100px;
          font-size: 13px;
          color: #475569;
          font-weight: 600;
          border: 1px solid #e2e8f0;
        }
      `}</style>

      <div className="contact-container" style={{
        maxWidth: "900px",
        width: "100%",
        background: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(20px)",
        borderRadius: "48px",
        padding: "60px 40px",
        border: "1px solid rgba(255, 255, 255, 0.5)",
        boxShadow: "0 40px 80px -20px rgba(0,0,0,0.08)",
        textAlign: "center"
      }}>
        
        {/* Status Badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          background: "#fff",
          border: "1px solid #e2e8f0",
          padding: "10px 20px",
          borderRadius: "100px",
          fontSize: "12px",
          fontWeight: "700",
          color: "#64748b",
          textTransform: "uppercase",
          letterSpacing: "1.2px",
          marginBottom: "32px"
        }}>
          <span style={{ width: "8px", height: "8px", background: "#22c55e", borderRadius: "50%", boxShadow: "0 0 12px #22c55e" }} />
          Open for Collaborations
        </div>

        <h2 style={{
          fontSize: "clamp(32px, 5vw, 56px)",
          fontWeight: "900",
          color: "#0f172a",
          letterSpacing: "-0.04em",
          lineHeight: "1.1",
          marginBottom: "24px"
        }}>
          Transforming ideas into <br />
          <span style={{ 
            background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>Scalable Digital Realities.</span>
        </h2>

        {/* Dynamic Services List */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px", marginBottom: "32px" }}>
          {services.map(s => <span key={s} className="service-pill">{s}</span>)}
        </div>

        <p style={{ 
          color: "#64748b", 
          fontSize: "18px", 
          maxWidth: "700px", 
          margin: "0 auto 48px",
          lineHeight: "1.7" 
        }}>
          From launching high-performance <strong>SaaS MVPs</strong> for startups to architecting 
          robust <strong>enterprise solutions</strong> and guiding students through 
          complex <strong>Final Year Projects</strong>—I bridge the gap between vision and code.
        </p>

        {/* Email Box */}
        <div 
          onClick={handleCopy}
          style={{
            background: "#0f172a",
            padding: "24px 40px",
            borderRadius: "28px",
            display: "inline-flex",
            flexDirection: "column",
            cursor: "pointer",
            width: "100%",
            maxWidth: "480px",
            marginBottom: "50px",
            transition: "all 0.3s ease",
            boxShadow: "0 25px 50px -12px rgba(15, 23, 42, 0.25)",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <span style={{ color: "#818cf8", fontSize: "11px", fontWeight: "800", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "8px" }}>
            {isCopied ? "✨ Copied to clipboard!" : "Ready to Start? Drop an Email"}
          </span>
          <span style={{ fontSize: "clamp(15px, 4vw, 20px)", color: "#fff", fontWeight: "700" }}>
            tanzeelaofficialdev@gmail.com
          </span>
        </div>

        {/* Social Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "16px"
        }}>
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                padding: "18px",
                borderRadius: "20px",
                background: "#fff",
                border: "1px solid #f1f5f9",
                color: "#1e293b",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: "700"
              }}
            >
              <span>{social.icon}</span>
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactPage;