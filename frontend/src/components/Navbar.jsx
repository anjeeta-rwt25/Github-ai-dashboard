import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ loggedIn }) {
  const navigate = useNavigate();
  const styles = {
    nav: {
      display: "flex",
      justifyContent: "center",
      gap: "30px",
      padding: "20px",
      backgroundColor: "#2575fc",
      color: "#fff",
      fontWeight: "bold",
    },
    link: {
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
  };

  return (
    <nav style={styles.nav}>
      <span style={styles.link} onClick={() => navigate("/")}>Home</span>
      <span style={styles.link} onClick={() => navigate("/features")}>Features</span>
      <span style={styles.link} onClick={() => navigate("/about")}>About</span>
      {!loggedIn && <span style={styles.link} onClick={() => navigate("/login")}>Login</span>}
    </nav>
  );
}
