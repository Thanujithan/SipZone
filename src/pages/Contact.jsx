import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Contact.css";

import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  Send,
} from "lucide-react";

function Contact() {
  return (
    <div className="contactPage">
      <Navbar />

      <section className="contactHero">
        <p className="contactTag">CONTACT SIPZONE</p>

        <h1>
          Let’s Stay <span>Connected.</span>
        </h1>

        <p>
          Have a question, feedback or special request? Reach out to us and
          we’ll be happy to help.
        </p>
      </section>

      <section className="contactSection">
        <div className="contactInfo">

          <div className="contactInfoCard">
            <div className="contactInfoIcon">
              <MapPin size={25} />
            </div>

            <div>
              <h3>Visit Us</h3>
              <p>Ampara, Sri Lanka</p>
            </div>
          </div>

          <div className="contactInfoCard">
            <div className="contactInfoIcon">
              <Phone size={25} />
            </div>

            <div>
              <h3>Call Us</h3>
              <p>+94 75 265 5647</p>
            </div>
          </div>

          <div className="contactInfoCard">
            <div className="contactInfoIcon">
              <Mail size={25} />
            </div>

            <div>
              <h3>Email Us</h3>
              <p>sipzone@gmail.com</p>
            </div>
          </div>

          <div className="contactInfoCard">
            <div className="contactInfoIcon">
              <Clock3 size={25} />
            </div>

            <div>
              <h3>Opening Hours</h3>
              <p>Mon - Sun : 8:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>

        <div className="contactFormCard">
          <p className="formTag">SEND A MESSAGE</p>

          <h2>
            We’d Love to <span>Hear From You.</span>
          </h2>

          <form>
            <div className="formRow">
              <div className="inputGroup">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                />
              </div>

              <div className="inputGroup">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="inputGroup">
              <label>Phone Number</label>
              <input
                type="text"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="inputGroup">
              <label>Message</label>
              <textarea
                rows="5"
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <button className="sendMessageBtn" type="submit">
              Send Message
              <Send size={17} />
            </button>
          </form>
        </div>
      </section>

      <section className="contactMapSection">
        <div className="mapPlaceholder">
          <MapPin size={35} />

          <h3>Find SipZone</h3>

          <p>Ampara, Sri Lanka</p>

          <span>Google Map integration can be added later.</span>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Contact;