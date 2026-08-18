import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  Package,
  CalendarDays,
  CreditCard,
  MapPin,
  ChevronRight,
} from "lucide-react";

import "./Orders.css";

function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("sipzone-token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/orders/my-orders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Unable to load orders.");
          return;
        }

        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } catch (error) {
        console.error("Orders Error:", error);
        setError("Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "delivered";
      case "Cancelled":
        return "cancelled";
      case "Preparing":
        return "preparing";
      case "Out for Delivery":
        return "delivery";
      case "Confirmed":
        return "confirmed";
      default:
        return "pending";
    }
  };

  return (
    <div className="ordersPage">
      <Navbar />

      <section className="ordersHero">
        <p className="ordersTag">MY ORDERS</p>

        <h1>
          Your Order <span>History.</span>
        </h1>

        <p>
          View and track all your SipZone orders in one place.
        </p>
      </section>

      <section className="ordersContainer">
        {loading && (
          <div className="ordersStateBox">
            Loading your orders...
          </div>
        )}

        {!loading && error && (
          <div className="ordersStateBox error">
            {error}
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="ordersEmpty">
            <div className="ordersEmptyIcon">
              <Package size={36} />
            </div>

            <h2>No Orders Yet</h2>

            <p>
              Your placed orders will appear here.
            </p>

            <button onClick={() => navigate("/menu")}>
              Explore Menu
            </button>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="ordersList">
            {orders.map((order) => (
              <div className="ordersCard" key={order._id}>
                <div className="ordersCardHeader">
                  <div>
                    <span>ORDER</span>

                    <h3>
                      #{order._id?.slice(-8).toUpperCase()}
                    </h3>
                  </div>

                  <span
                    className={`ordersStatus ${getStatusClass(
                      order.status
                    )}`}
                  >
                    {order.status || "Pending"}
                  </span>
                </div>

                <div className="ordersProducts">
                  {order.items?.map((item, index) => (
                    <div
                      className="ordersProduct"
                      key={`${order._id}-${index}`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div>
                        <strong>{item.name}</strong>

                        <span>
                          Qty: {item.quantity}
                        </span>
                      </div>

                      <strong className="ordersItemPrice">
                        LKR {item.price * item.quantity}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="ordersMeta">
                  <div>
                    <CalendarDays size={17} />

                    <span>
                      {formatDate(order.createdAt)}
                    </span>
                  </div>

                  <div>
                    <CreditCard size={17} />

                    <span>
                      {order.paymentMethod ||
                        "Cash on Delivery"}
                    </span>
                  </div>

                  <div>
                    <MapPin size={17} />

                    <span>
                      {order.deliveryAddress}
                    </span>
                  </div>
                </div>

                <div className="ordersFooter">
                  <div>
                    <small>Total</small>

                    <strong>
                      LKR {order.totalAmount}
                    </strong>
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/orders/${order._id}`)
                    }
                  >
                    View Details
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default Orders;