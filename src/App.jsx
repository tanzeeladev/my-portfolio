import React, { useState } from "react";
import Navbar from "./pages/Navbar";
import HomePage from "./pages/Home";
import ProjectsPage from "./pages/Project";
import ExpertisePage from "./pages/Experience";
import StoryPage from "./pages/Story";
import ContactPage from "./pages/Contact";
import "./App.css";

export default function Portfolio() {
  const [activePage, setActivePage] = useState("home");

  const renderContent = () => {
    switch (activePage) {
      case "home":
        return <HomePage setActivePage={setActivePage} />;
      case "projects":
        return <ProjectsPage />;
      case "skills":
        return <ExpertisePage />;
      case "about":
        return <StoryPage />;
      case "contact":
        return <ContactPage />;
      default:
        return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f9fafb",
        color: "#111827",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        minHeight: "100vh",
      }}
    >
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "80px 24px",
        }}
      >
        {renderContent()}
      </main>
    </div>
  );
}