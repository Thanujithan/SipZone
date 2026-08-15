import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footerGlow"></div>

      <div className="footerContainer">

        {/* BRAND */}
        <div className="footerBrand">
          <Link to="/" className="footerLogo">
            <span>☕</span>
            Sip<span className="zoneText">Zone</span>
          </Link>

          <p>
            Your perfect destination for handcrafted coffee,
            refreshing juices and delicious smoothies.
          </p>

          <div className="socialLinks">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="TikTok">♪</a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footerColumn">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        {/* OUR MENU */}
        <div className="footerColumn">
          <h3>Our Menu</h3>

          <Link to="/menu">Coffee</Link>
          <Link to="/menu">Fresh Juices</Link>
          <Link to="/menu">Smoothies</Link>
          <Link to="/menu">All Drinks</Link>
        </div>

        {/* OPENING HOURS */}
        <div className="footerColumn">
          <h3>Opening Hours</h3>

          <div className="openingRow">
            <span>Mon - Fri</span>
            <strong>8:00 AM - 10:00 PM</strong>
          </div>

          <div className="openingRow">
            <span>Saturday</span>
            <strong>9:00 AM - 11:00 PM</strong>
          </div>

          <div className="openingRow">
            <span>Sunday</span>
            <strong>9:00 AM - 10:00 PM</strong>
          </div>
        </div>

        {/* CONTACT */}
        <div className="footerColumn">
          <h3>Contact Us</h3>

          <p className="contactItem">
            <span>📍</span>
            Sri Lanka
          </p>

          <p className="contactItem">
            <span>☎</span>
            +94 XX XXX XXXX
          </p>

          <p className="contactItem">
            <span>✉</span>
            sipzone@gmail.com
          </p>
        </div>

      </div>

      <div className="footerBottom">
        <p>
          © 2026 <span>SipZone</span>. All Rights Reserved.
        </p>

        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;