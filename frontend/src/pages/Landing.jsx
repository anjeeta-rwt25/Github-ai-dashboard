import React from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css"; // custom CSS for animations, colors, hover

export default function Landing({ loggedIn }) {
  const navigate = useNavigate();

  const handleGetStarted = () => {
  // Check login from localStorage (Firebase/Backend stores it here usually)
  const user = localStorage.getItem("user");

  if (loggedIn) {
    navigate("/dashboard");
  } else {
    navigate("/login");
  }
};


  return (
    <div className="landing-container">
      <nav className="navbar">
        <h1 className="logo">Portfolio Analyzer</h1>
        <div className="nav-links">
          <button onClick={() => window.scrollTo(0, 0)}>Home</button>
          <button onClick={() => document.getElementById("features").scrollIntoView({ behavior: "smooth" })}>Features</button>
          <button onClick={() => document.getElementById("about").scrollIntoView({ behavior: "smooth" })}>About</button>
          <button onClick={() => navigate("/login")}>Login</button>
        </div>
      </nav>

      <header className="hero-section">
        <h2>Analyze Your GitHub Repositories</h2>
        <p>Get actionable insights and improve your developer profile.</p>
        <button className="get-started-btn" onClick={handleGetStarted}>
          Get Started
        </button>
      </header>

      <section id="features" className="features-section">
        <h3>Features</h3>
        <ul>
          <li>Analyze repos</li>
          <li>See contributions & stats</li>
          <li>Get improvement suggestions</li>
        </ul>
      </section>

      <section id="about" className="about-section">
        <h3>About This Project</h3>
        <p>This tool helps developers understand their GitHub profiles and improve their repositories.</p>
      </section>
    </div>
  );
}
