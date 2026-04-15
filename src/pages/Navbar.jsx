import React, { useState } from "react";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Expertise" },
  { id: "about", label: "About" },
  { id: "contact", label: "Hire Me", isPrimary: true }, // Added isPrimary
];

const styles = {
  // ... (keeping other styles the same)
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "18px 40px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #f0f0f0",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#111827",
    cursor: "pointer",
    letterSpacing: "-0.5px",
    userSelect: "none",
  },
  logoSpan: {
    color: "#6366f1",
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  navBtn: (isActive, isPrimary) => ({
    // Conditional styling for "Hire Me" button
    background: isPrimary ? "#6366f1" : (isActive ? "#f3f4f6" : "transparent"),
    color: isPrimary ? "#ffffff" : (isActive ? "#111827" : "#6b7280"),
    border: "none",
    borderRadius: "10px",
    padding: "10px 20px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    letterSpacing: "0.2px",
    boxShadow: isPrimary ? "0 4px 14px rgba(99, 102, 241, 0.3)" : "none",
  }),
  hamburger: {
    display: "none",
    flexDirection: "column",
    gap: "5px",
    cursor: "pointer",
    background: "none",
    border: "none",
    padding: "4px",
  },
  hamburgerLine: {
    width: "22px",
    height: "2px",
    backgroundColor: "#111827",
    borderRadius: "2px",
    transition: "all 0.3s ease",
  },
  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    padding: "12px 20px 16px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #f0f0f0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
  },
  mobileBtn: (isActive, isPrimary) => ({
    background: isPrimary ? "#6366f1" : (isActive ? "#f3f4f6" : "transparent"),
    color: isPrimary ? "#ffffff" : (isActive ? "#111827" : "#6b7280"),
    border: "none",
    borderRadius: "8px",
    padding: "12px 16px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    textAlign: isPrimary ? "center" : "left",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    transition: "all 0.2s ease",
    marginTop: isPrimary ? "8px" : "0",
  }),
};

const Navbar = ({ activePage, setActivePage }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id) => {
    setActivePage(id);
    setMenuOpen(false);
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;800&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @media (max-width: 640px) {
          .navbar-links { display: none !important; }
          .navbar-hamburger { display: flex !important; }
        }
        .nav-btn-hover:hover {
          background: #f3f4f6 !important;
          color: #111827 !important;
          transform: translateY(-1px);
        }
        .primary-btn-hover:hover {
          background: #4f46e5 !important;
          color: #ffffff !important;
          box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4) !important;
          transform: translateY(-1px);
        }
      `}</style>

      <nav style={styles.nav}>
        <div style={styles.logo} onClick={() => handleNav("home")}>
          Tanzila<span style={styles.logoSpan}>.</span>
        </div>

        <div className="navbar-links" style={styles.navLinks}>
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                style={styles.navBtn(isActive, link.isPrimary)}
                className={link.isPrimary ? "primary-btn-hover" : "nav-btn-hover"}
                onClick={() => handleNav(link.id)}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        <button
          className="navbar-hamburger"
          style={styles.hamburger}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span style={{ ...styles.hamburgerLine, transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
          <span style={{ ...styles.hamburgerLine, opacity: menuOpen ? 0 : 1 }} />
          <span style={{ ...styles.hamburgerLine, transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
        </button>
      </nav>

      {menuOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                style={styles.mobileBtn(isActive, link.isPrimary)}
                onClick={() => handleNav(link.id)}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
};

export { navLinks };
export default Navbar;