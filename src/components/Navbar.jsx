import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  LogOut,
  ChevronDown,
} from "lucide-react";

import useCart from "../context/useCart";

function Navbar() {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);

  const [lightMode, setLightMode] = useState(() => {
    const savedTheme = localStorage.getItem("sipzone-theme");
    return savedTheme === "light";
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("sipzone-user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  /* =========================
     LIGHT / DARK MODE
  ========================= */

  useEffect(() => {
    if (lightMode) {
      document.body.classList.add("light-mode");
      localStorage.setItem("sipzone-theme", "light");
    } else {
      document.body.classList.remove("light-mode");
      localStorage.setItem("sipzone-theme", "dark");
    }
  }, [lightMode]);

  /* =========================
     CLOSE PROFILE DROPDOWN
  ========================= */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  /* =========================
     LOGOUT
  ========================= */

  const handleLogout = () => {
    localStorage.removeItem("sipzone-token");
    localStorage.removeItem("sipzone-user");

    setUser(null);
    setProfileOpen(false);

    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* LOGO */}

      <Link to="/" className="logo">
        <span className="logoIcon">☕</span>

        <span className="sipText">Sip</span>

        <span className="zoneText">Zone</span>
      </Link>

      {/* NAVIGATION */}

      <div className="navLinks">
        <Link to="/">Home</Link>

        <Link to="/menu">
          Menu
        </Link>

        <Link to="/coffee">
          Coffee
        </Link>

        <Link to="/juices">
          Juices
        </Link>

        <Link to="/about">
          About
        </Link>

        <Link to="/contact">
          Contact
        </Link>
      </div>

      {/* RIGHT SIDE */}

      <div className="navActions">

        {/* THEME */}

        <button
          className="themeBtn"
          onClick={() =>
            setLightMode((current) => !current)
          }
          aria-label="Toggle theme"
        >
          {lightMode ? "🌙" : "☀️"}
        </button>

        {/* CART */}

        <Link
          to="/cart"
          className="cartBtn"
          aria-label="Shopping cart"
        >
          <ShoppingCart size={20} />

          {cartCount > 0 && (
            <span className="cartCount">
              {cartCount}
            </span>
          )}
        </Link>

        {/* LOGIN / PROFILE */}

        {user ? (
          <div
            className="profileMenu"
            ref={profileRef}
          >
            <button
              className="profileButton"
              onClick={() =>
                setProfileOpen((current) => !current)
              }
            >
              <span className="profileAvatar">
                <User size={19} />
              </span>

              <span className="profileName">
                {user.name}
              </span>

              <ChevronDown
                size={17}
                className={
                  profileOpen
                    ? "profileArrow rotate"
                    : "profileArrow"
                }
              />
            </button>

            {profileOpen && (
              <div className="profileDropdown">

                <button
                  className="profileDropdownItem"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/profile");
                  }}
                >
                  <User size={18} />

                  <span>Profile</span>
                </button>

                <div className="profileDivider"></div>

                <button
                  className="profileDropdownItem logoutItem"
                  onClick={handleLogout}
                >
                  <LogOut size={18} />

                  <span>Logout</span>
                </button>

              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="navLoginBtn"
          >
            Login
          </Link>
        )}

      </div>

    </nav>
  );
}

export default Navbar;