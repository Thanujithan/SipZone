import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import useCart from "../context/useCart";

function Navbar() {
  const { cartCount } = useCart();

  const [lightMode, setLightMode] = useState(() => {
    const savedTheme = localStorage.getItem("sipzone-theme");

    return savedTheme === "light";
  });

  useEffect(() => {
    if (lightMode) {
      document.body.classList.add("light-mode");
      localStorage.setItem("sipzone-theme", "light");
    } else {
      document.body.classList.remove("light-mode");
      localStorage.setItem("sipzone-theme", "dark");
    }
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
          onClick={() => setLightMode((current) => !current)}
          aria-label="Toggle theme"
        >
          {lightMode ? "🌙" : "☀️"}
        </button>

        <Link to="/cart" className="cartBtn">
          <ShoppingCart size={20} />

          {cartCount > 0 && (
            <span className="cartCount">
              {cartCount}
            </span>
          )}
        </Link>

        <Link to="/login" className="navLoginBtn">
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;