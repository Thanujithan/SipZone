import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./About.css";

import {
  Coffee,
  Citrus,
  CupSoda,
  Leaf,
  Sparkles,
  Heart,
  Zap,
} from "lucide-react";

function About() {
  return (
    <div className="aboutPage">
      <Navbar />

      <section className="aboutHero">
        {/* LEFT SIDE */}
        <div className="aboutText">
          <p className="aboutTag">ABOUT SIPZONE</p>

          <h1>
            More Than a Drink,
            <br />
            <span>It’s a Fresh Experience.</span>
          </h1>

          <p className="aboutDescription">
            SipZone is a modern coffee and juice destination created to bring
            together rich handcrafted coffee, fresh fruit juices and creamy
            smoothies in one refreshing place.
          </p>

          <p className="aboutDescription">
            Our goal is simple — serve quality drinks made with fresh
            ingredients while giving every customer a smooth, enjoyable and
            memorable experience.
          </p>

          <div className="aboutStats">
            <div>
              <strong>25+</strong>
              <span>Coffee Varieties</span>
            </div>

            <div>
              <strong>30+</strong>
              <span>Juice Flavours</span>
            </div>

            <div>
              <strong>1K+</strong>
              <span>Happy Customers</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="aboutVisual">
          <div className="aboutGlow"></div>

          <div className="aboutCard mainCard">
            <div className="aboutIcon">
              <Coffee size={28} strokeWidth={1.8} />
            </div>

            <h3>Premium Coffee</h3>

            <p>
              Carefully brewed using rich and quality coffee.
            </p>
          </div>

          <div className="aboutCard juiceCardAbout">
            <div className="aboutIcon">
              <Citrus size={28} strokeWidth={1.8} />
            </div>

            <h3>Fresh Juices</h3>

            <p>
              Refreshing fruit drinks made with fresh ingredients.
            </p>
          </div>

          <div className="aboutCard smoothieCard">
            <div className="aboutIcon">
              <CupSoda size={28} strokeWidth={1.8} />
            </div>

            <h3>Creamy Smoothies</h3>

            <p>
              Delicious and refreshing blends for every mood.
            </p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="valuesSection">
        <p className="valuesTag">WHY CHOOSE US</p>

        <h2>
          Made with <span>Quality & Care.</span>
        </h2>

        <div className="valuesGrid">
          <div className="valueCard">
            <div className="valueIcon">
              <Leaf size={24} strokeWidth={1.8} />
            </div>

            <h3>Fresh Ingredients</h3>

            <p>
              We focus on fresh and carefully selected ingredients in every
              drink.
            </p>
          </div>

          <div className="valueCard">
            <div className="valueIcon">
              <Sparkles size={24} strokeWidth={1.8} />
            </div>

            <h3>Premium Quality</h3>

            <p>
              Every coffee, juice and smoothie is prepared with quality in
              mind.
            </p>
          </div>

          <div className="valueCard">
            <div className="valueIcon">
              <Heart size={24} strokeWidth={1.8} />
            </div>

            <h3>Customer First</h3>

            <p>
              We aim to provide a friendly, simple and enjoyable customer
              experience.
            </p>
          </div>

          <div className="valueCard">
            <div className="valueIcon">
              <Zap size={24} strokeWidth={1.8} />
            </div>

            <h3>Fast Service</h3>

            <p>
              Quick preparation and convenient ordering without compromising
              quality.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;