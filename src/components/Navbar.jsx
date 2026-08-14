function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <span className="logoIcon">☕</span>
        Sip<span>Zone</span>
      </div>

      <div className="navLinks">
        <a className="active" href="#home">Home</a>
        <a href="#menu">Menu</a>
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