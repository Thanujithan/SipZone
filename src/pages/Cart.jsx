import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useCart from "../context/useCart";
import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import "./Cart.css";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    cartTotal,
  } = useCart();

  return (
    <div className="cartPage">
      <Navbar />

      <section className="cartHero">
        <p className="cartTag">YOUR CART</p>

        <h1>
          Your Favourite <span>Drinks.</span>
        </h1>

        <p>
          Review your selected drinks and update quantities before checkout.
        </p>
      </section>

      {cartItems.length === 0 ? (
        <div className="emptyCart">
          <div className="emptyCartIcon">
            <ShoppingBag size={38} />
          </div>

          <h2>Your cart is empty</h2>

          <p>Add your favourite coffee, juices or smoothies.</p>

          <a href="/menu" className="continueBtn">
            Explore Menu →
          </a>
        </div>
      ) : (
        <section className="cartContainer">
          <div className="cartItems">
            {cartItems.map((item) => (
              <div className="cartItem" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cartItemImage"
                />

                <div className="cartItemInfo">
                  <span className="cartCategory">
                    {item.category || "Drink"}
                  </span>

                  <h3>{item.name}</h3>

                  <p>LKR {item.price}</p>
                </div>

                <div className="quantityBox">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="itemTotal">
                  <small>Total</small>

                  <strong>
                    LKR {item.price * item.quantity}
                  </strong>
                </div>

                <button
                  className="removeCartBtn"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="cartSummary">
            <p className="summaryTag">ORDER SUMMARY</p>

            <h2>Cart Total</h2>

            <div className="summaryRow">
              <span>Subtotal</span>
              <strong>LKR {cartTotal}</strong>
            </div>

            <div className="summaryRow">
              <span>Delivery</span>
              <strong>Free</strong>
            </div>

            <div className="summaryDivider"></div>

            <div className="summaryTotal">
              <span>Total</span>
              <strong>LKR {cartTotal}</strong>
            </div>

            <Link
                to="/checkout"
                className="checkoutBtn"
                >
                Proceed to Checkout →
            </Link>

            <button
              className="clearCartBtn"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default Cart;