import { useNavigate } from "react-router-dom";
import heroDrinks from "../assets/Coffee & Juice.png";

function Hero() {
  const navigate = useNavigate();

  return (
    <main className="homePage" id="home">
      <section className="hero">

        <div className="heroLeft">

          <p className="heroTag">
            FRESHLY BREWED • NATURALLY BLENDED
          </p>

          <h1>
            Your Perfect
            <br />
            Sip,
            <br />
            <span>Anytime.</span>
          </h1>

          <p className="heroDescription">
            From rich handcrafted coffee to refreshing fresh fruit juices,
            SipZone brings your favourite drinks together in one place.
          </p>

          <div className="heroButtons">

            <button
              className="exploreBtn"
              onClick={() => navigate("/menu")}
            >
              Explore Menu <span>→</span>
            </button>

            <button
              className="orderOutlineBtn"
              onClick={() => navigate("/menu")}
            >
              Order Now <span>→</span>
            </button>

          </div>

          <div className="features">

            <div className="feature">
              <div className="featureIcon">🌿</div>
              <h3>100% Natural</h3>
              <p>Fresh & Healthy</p>
            </div>

            <div className="feature">
              <div className="featureIcon">☕</div>
              <h3>Premium Quality</h3>
              <p>Finest Ingredients</p>
            </div>

            <div className="feature">
              <div className="featureIcon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>At Your Doorstep</p>
            </div>

            <div className="feature">
              <div className="featureIcon">✓</div>
              <h3>Safe & Hygienic</h3>
              <p>Carefully Prepared</p>
            </div>

          </div>

        </div>

        <div className="heroRight">

          <div className="heroGlow"></div>

          <div className="neonCircle circleOuter"></div>
          <div className="neonCircle circleInner"></div>

          <img
            src={heroDrinks}
            alt="SipZone Coffee and Fresh Juice"
            className="heroDrinksImage"
          />

          <div className="freshBadge">
            <span>🌿</span>
            <strong>100%</strong>
            <small>Fresh</small>
          </div>

        </div>

      </section>

      <section className="statsBar">

        <div className="statItem">
          <div className="statIcon">☕</div>

          <div>
            <strong>25+</strong>
            <span>Coffee Varieties</span>
          </div>
        </div>

        <div className="statDivider"></div>

        <div className="statItem">
          <div className="statIcon">🥤</div>

          <div>
            <strong>30+</strong>
            <span>Juice Flavours</span>
          </div>
        </div>

        <div className="statDivider"></div>

        <div className="statItem">
          <div className="statIcon">☺</div>

          <div>
            <strong>1K+</strong>
            <span>Happy Customers</span>
          </div>
        </div>

        <div className="statDivider"></div>

        <div className="statItem">
          <div className="statIcon">☆</div>

          <div>
            <strong>4.9</strong>
            <span>Customer Rating</span>
          </div>
        </div>

      </section>
    </main>
  );
}

export default Hero;