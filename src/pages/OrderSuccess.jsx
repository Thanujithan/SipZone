import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CheckCircle2 } from "lucide-react";
import "./OrderSuccess.css";

function OrderSuccess() {
  return (
    <div className="orderSuccessPage">
      <Navbar />

      <section className="orderSuccessCard">
        <div className="successIcon">
          <CheckCircle2 size={56} strokeWidth={1.8} />
        </div>

        <p className="successTag">ORDER CONFIRMED</p>

        <h1>
          Thank You for Your <span>Order!</span>
        </h1>

        <p className="successDescription">
          Your SipZone order has been placed successfully.
          We’ll prepare your drinks and get them ready for delivery.
        </p>

        <div className="successActions">
          <Link to="/menu" className="successPrimaryBtn">
            Order More
          </Link>

          <Link to="/" className="successSecondaryBtn">
            Back to Home
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default OrderSuccess;