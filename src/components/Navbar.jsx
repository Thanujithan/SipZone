import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("light-mode", lightMode);
  }, [lightMode]);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logoIcon">☕</span>
        Sip<span>Zone</span>
      </Link>

      <div className="navLinks">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/coffee">Coffee</Link>
        <Link to="/juices">Juices</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="navActions">
        <button
          className="themeBtn"
          onClick={() => setLightMode(!lightMode)}
          aria-label="Toggle theme"
        >
          {lightMode ? "🌙" : "☀️"}
        </button>

        <Link to="/login" className="navLoginBtn">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;