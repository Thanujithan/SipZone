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

  const savedUser = localStorage.getItem("sipzone-user");

  let user = null;

  try {
    user = savedUser
      ? JSON.parse(savedUser)
      : null;
  } catch (error) {
    console.error("Invalid saved user:", error);
  }

  const [formData, setFormData] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: "",
    paymentMethod: "cod",
  });

  const [message, setMessage] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (cartItems.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    const token = localStorage.getItem("sipzone-token");

    if (!token) {
      setMessage("Please login before placing your order.");

      setTimeout(() => {
        navigate("/login");
      }, 800);

      return;
    }

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.city.trim()
    ) {
      setMessage("Please fill all delivery details.");
      return;
    }

    const orderItems = cartItems.map((item) => ({
      productId: String(item.id),
      name: item.name,
      image: item.image || "",
      price: Number(item.price),
      quantity: Number(item.quantity),
    }));

    const orderData = {
      items: orderItems,

      totalAmount: Number(cartTotal),

      deliveryAddress: `${formData.address.trim()}, ${formData.city.trim()}`,

      phone: formData.phone.trim(),

      paymentMethod:
        formData.paymentMethod === "cod"
          ? "Cash on Delivery"
          : "Card",
    };

    console.log("Sending order:", orderData);

    try {
      setPlacingOrder(true);

      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      console.log("Order API response:", data);

      if (response.status === 401) {
        localStorage.removeItem("sipzone-token");
        localStorage.removeItem("sipzone-user");

        setMessage("Your login session has expired. Please login again.");

        setTimeout(() => {
          navigate("/login");
        }, 1000);

        return;
      }

      if (!response.ok) {
        setMessage(
          data.message ||
            `Order failed. Server returned ${response.status}.`
        );

        return;
      }

      if (!data.order) {
        setMessage("Order created, but order details were not returned.");
        return;
      }

      localStorage.setItem(
        "sipzone-last-order",
        JSON.stringify(data.order)
      );

      clearCart();

      navigate("/order-success");
    } catch (error) {
      console.error("Place Order Error:", error);

      setMessage(
        "Cannot connect to the backend server. Make sure backend is running on port 5000."
      );
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="checkoutPage">
      <Navbar />

      <section className="checkoutHero">
        <p className="checkoutTag">
          CHECKOUT
        </p>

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
                  checked={formData.paymentMethod === "cod"}
                  onChange={handleChange}
                />

                <div>
                  <strong>
                    Cash on Delivery
                  </strong>

                  <span>
                    Pay when your order arrives
                  </span>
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
                  checked={formData.paymentMethod === "card"}
                  onChange={handleChange}
                />

                <div>
                  <strong>
                    Card Payment
                  </strong>

                  <span>
                    Online payment can be added later
                  </span>
                </div>
              </label>
            </div>
          </div>

          {message && (
            <p className="checkoutMessage">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="placeOrderBtn"
            disabled={
              cartItems.length === 0 ||
              placingOrder
            }
          >
            {placingOrder
              ? "Placing Order..."
              : "Place Order →"}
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
                    <h3>
                      {item.name}
                    </h3>

                    <span>
                      Qty: {item.quantity}
                    </span>
                  </div>

                  <strong>
                    LKR{" "}
                    {item.price * item.quantity}
                  </strong>
                </div>
              ))
            )}
          </div>

          <div className="checkoutDivider"></div>

          <div className="checkoutSummaryRow">
            <span>Subtotal</span>

            <strong>
              LKR {cartTotal}
            </strong>
          </div>

          <div className="checkoutSummaryRow">
            <span>Delivery</span>
            <strong>Free</strong>
          </div>

          <div className="checkoutDivider"></div>

          <div className="checkoutTotal">
            <span>Total</span>

            <strong>
              LKR {cartTotal}
            </strong>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Checkout;