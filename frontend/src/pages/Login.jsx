import React from "react";
import { auth, provider } from "./firebase.js"; 
import { GithubAuthProvider, signInWithPopup } from "firebase/auth"; 
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const githubLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Correct way to get GitHub credential
      const credential = GithubAuthProvider.credentialFromResult(result);
      const accessToken = credential?.accessToken; // optional chaining

      // Save user + token to localStorage
      localStorage.setItem("user", JSON.stringify({ ...user, accessToken }));

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  // Inline CSS styles
  const pageStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #2f303fff, #76a8b8ff)",
    fontFamily: "'Poppins', sans-serif",
    color: "white",
    textAlign: "center",
  };

  const containerStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    padding: "50px 40px",
    borderRadius: "20px",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
    animation: "fadeIn 1s ease forwards",
  };

  const titleStyle = {
    fontSize: "2.5rem",
    marginBottom: "15px",
    animation: "slideDown 0.8s ease forwards",
  };

  const subtitleStyle = {
    fontSize: "1.2rem",
    marginBottom: "30px",
    opacity: 0.9,
  };

  const buttonStyle = {
    padding: "12px 30px",
    fontSize: "1.1rem",
    fontWeight: "bold",
    border: "none",
    borderRadius: "50px",
    cursor: "pointer",
    background: "#24292f",
    color: "white",
    transition: "transform 0.2s, background 0.3s",
  };

  const buttonHoverStyle = {
    transform: "scale(1.1)",
    background: "#444c56",
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>Portfolio Analyzer</h1>
        <p style={subtitleStyle}>
          Analyze your GitHub repositories, get actionable insights, and improve your developer profile.
        </p>
        <button
          style={buttonStyle}
          onMouseOver={(e) => Object.assign(e.target.style, buttonHoverStyle)}
          onMouseOut={(e) => Object.assign(e.target.style, buttonStyle)}
          onClick={githubLogin}
        >
          Login with GitHub
        </button>
      </div>
    </div>
  );
}
