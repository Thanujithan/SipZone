import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useCart from "../context/useCart";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const {
    cartItems,
    cartTotal,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "cod",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      return;
    }

    clearCart();

    navigate("/order-success");
  };

  return (
    <div className="checkoutPage">
      <Navbar />

      <section className="checkoutHero">
        <p className="checkoutTag">CHECKOUT</p>

        <h1>
          Complete Your <span>Order.</span>
        </h1>

        <p>
          Enter your delivery details and review your order before placing it.
        </p>
      </section>

      <section className="checkoutContainer">
        <form
          className="checkoutForm"
          onSubmit={handleSubmit}
        >
          <p className="checkoutSmallTag">
            DELIVERY INFORMATION
          </p>

          <h2>Your Details</h2>

          <div className="checkoutInputGroup">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="checkoutInputGroup">
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="checkoutInputGroup">
            <label>Delivery Address</label>

            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your delivery address"
              rows="4"
              required
            />
          </div>

          <div className="checkoutInputGroup">
            <label>City</label>

            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter your city"
              required
            />
          </div>

          <div className="paymentSection">
            <p className="checkoutSmallTag">
              PAYMENT METHOD
            </p>

            <div className="paymentOptions">
              <label
                className={
                  formData.paymentMethod === "cod"
                    ? "paymentOption active"
                    : "paymentOption"
                }
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={
                    formData.paymentMethod === "cod"
                  }
                  onChange={handleChange}
                />

                <div>
                  <strong>Cash on Delivery</strong>
                  <span>Pay when your order arrives</span>
                </div>
              </label>

              <label
                className={
                  formData.paymentMethod === "card"
                    ? "paymentOption active"
                    : "paymentOption"
                }
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={
                    formData.paymentMethod === "card"
                  }
                  onChange={handleChange}
                />

                <div>
                  <strong>Card Payment</strong>
                  <span>Online payment can be added later</span>
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="placeOrderBtn"
            disabled={cartItems.length === 0}
          >
            Place Order →
          </button>
        </form>

        <div className="checkoutSummary">
          <p className="checkoutSmallTag">
            ORDER SUMMARY
          </p>

          <h2>Your Order</h2>

          <div className="checkoutItems">
            {cartItems.length === 0 ? (
              <p className="noCheckoutItems">
                Your cart is empty.
              </p>
            ) : (
              cartItems.map((item) => (
                <div
                  className="checkoutItem"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="checkoutItemInfo">
                    <h3>{item.name}</h3>

                    <span>
                      Qty: {item.quantity}
                    </span>
                  </div>

                  <strong>
                    LKR {item.price * item.quantity}
                  </strong>
                </div>
              ))
            )}
          </div>

          <div className="checkoutDivider"></div>

          <div className="checkoutSummaryRow">
            <span>Subtotal</span>
            <strong>LKR {cartTotal}</strong>
          </div>

          <div className="checkoutSummaryRow">
            <span>Delivery</span>
            <strong>Free</strong>
          </div>

          <div className="checkoutDivider"></div>

          <div className="checkoutTotal">
            <span>Total</span>
            <strong>LKR {cartTotal}</strong>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Checkout;