import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <span className="logoIcon">☕</span>
        Sip<span>Zone</span>
      </Link>

      <div className="navLinks">
        <Link to="/" className="active">Home</Link>
        <Link to="/menu">Menu</Link>

        <a href="#coffee">Coffee</a>
        <a href="#juices">Juices</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="navLoginBtn">
        <span className="loginIcon">♙</span>
        Login
      </button>

    </nav>
  );
}

export default Navbar;