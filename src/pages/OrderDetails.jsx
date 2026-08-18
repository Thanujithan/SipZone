import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  CreditCard,
  Download,
  MapPin,
  Package,
  Phone,
} from "lucide-react";
import jsPDF from "jspdf";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "./OrderDetails.css";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem("sipzone-token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/orders/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Unable to load order.");
          return;
        }

        setOrder(data.order);
      } catch (error) {
        console.error("Order Details Error:", error);

        setError("Unable to connect to server.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const downloadBill = () => {
    if (!order) return;

    const pdf = new jsPDF();

    const shortId = order._id
      ?.slice(-8)
      .toUpperCase();

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(24);

    pdf.text("SipZone", 20, 22);

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");

    pdf.text("Coffee & Fresh Juice", 20, 29);

    pdf.setDrawColor(255, 138, 0);
    pdf.line(20, 35, 190, 35);

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(17);

    pdf.text("ORDER RECEIPT", 20, 48);

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");

    pdf.text(
      `Order ID: #${shortId}`,
      20,
      58
    );

    pdf.text(
      `Date: ${formatDate(order.createdAt)}`,
      20,
      65
    );

    pdf.text(
      `Status: ${order.status || "Pending"}`,
      20,
      72
    );

    let y = 88;

    pdf.setFont("helvetica", "bold");
    pdf.text("Delivery Details", 20, y);

    y += 10;

    pdf.setFont("helvetica", "normal");

    pdf.text(
      `Phone: ${order.phone || "N/A"}`,
      20,
      y
    );

    y += 7;

    const addressLines = pdf.splitTextToSize(
      `Address: ${order.deliveryAddress || "N/A"}`,
      165
    );

    pdf.text(addressLines, 20, y);

    y += addressLines.length * 6 + 10;

    pdf.setFont("helvetica", "bold");

    pdf.text("Order Items", 20, y);

    y += 10;

    pdf.setFontSize(9);

    pdf.text("Item", 20, y);
    pdf.text("Qty", 115, y);
    pdf.text("Price", 140, y);
    pdf.text("Total", 170, y);

    y += 5;

    pdf.line(20, y, 190, y);

    y += 8;

    pdf.setFont("helvetica", "normal");

    order.items?.forEach((item) => {
      if (y > 260) {
        pdf.addPage();
        y = 25;
      }

      const itemName = pdf.splitTextToSize(
        item.name,
        80
      );

      pdf.text(itemName, 20, y);

      pdf.text(
        String(item.quantity),
        118,
        y
      );

      pdf.text(
        `LKR ${item.price}`,
        140,
        y
      );

      pdf.text(
        `LKR ${item.price * item.quantity}`,
        170,
        y
      );

      y += Math.max(
        itemName.length * 5,
        7
      );
    });

    y += 5;

    pdf.line(20, y, 190, y);

    y += 12;

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(13);

    pdf.text("Grand Total", 125, y);

    pdf.text(
      `LKR ${order.totalAmount}`,
      165,
      y
    );

    y += 20;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(9);

    pdf.text(
      "Thank you for ordering from SipZone!",
      20,
      y
    );

    pdf.save(
      `SipZone-Bill-${shortId}.pdf`
    );
  };

  if (loading) {
    return (
      <div className="orderDetailsPage">
        <Navbar />

        <div className="orderDetailsState">
          Loading order details...
        </div>

        <Footer />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="orderDetailsPage">
        <Navbar />

        <div className="orderDetailsState error">
          <Package size={40} />

          <h2>Order Not Found</h2>

          <p>{error}</p>

          <button onClick={() => navigate("/orders")}>
            Back to My Orders
          </button>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="orderDetailsPage">
      <Navbar />

      <section className="orderDetailsHero">
        <button
          className="backOrdersBtn"
          onClick={() => navigate("/orders")}
        >
          <ArrowLeft size={17} />
          My Orders
        </button>

        <p className="orderDetailsTag">
          ORDER DETAILS
        </p>

        <h1>
          Order{" "}
          <span>
            #{order._id?.slice(-8).toUpperCase()}
          </span>
        </h1>

        <p>
          View your complete SipZone order information.
        </p>
      </section>

      <section className="orderDetailsContainer">

        <div className="orderDetailsMain">

          <div className="orderDetailsCard">
            <div className="orderDetailsHeader">
              <div>
                <p>ORDER STATUS</p>
                <h2>Order Information</h2>
              </div>

              <span className="detailsStatus">
                {order.status || "Pending"}
              </span>
            </div>

            <div className="orderInfoGrid">
              <div className="orderInfoBox">
                <CalendarDays size={20} />

                <div>
                  <span>Order Date</span>
                  <strong>
                    {formatDate(order.createdAt)}
                  </strong>
                </div>
              </div>

              <div className="orderInfoBox">
                <CreditCard size={20} />

                <div>
                  <span>Payment Method</span>
                  <strong>
                    {order.paymentMethod ||
                      "Cash on Delivery"}
                  </strong>
                </div>
              </div>

              <div className="orderInfoBox">
                <Phone size={20} />

                <div>
                  <span>Phone</span>
                  <strong>{order.phone}</strong>
                </div>
              </div>

              <div className="orderInfoBox">
                <MapPin size={20} />

                <div>
                  <span>Delivery Address</span>
                  <strong>
                    {order.deliveryAddress}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          <div className="orderDetailsCard">
            <div className="orderDetailsHeader">
              <div>
                <p>ITEMS</p>
                <h2>Your Drinks</h2>
              </div>

              <span className="detailsItemCount">
                {order.items?.reduce(
                  (total, item) =>
                    total + item.quantity,
                  0
                )}{" "}
                Items
              </span>
            </div>

            <div className="detailsItemsList">
              {order.items?.map((item, index) => (
                <div
                  className="detailsItem"
                  key={`${item.productId}-${index}`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="detailsItemInfo">
                    <h3>{item.name}</h3>

                    <span>
                      Quantity: {item.quantity}
                    </span>

                    <small>
                      LKR {item.price} each
                    </small>
                  </div>

                  <strong>
                    LKR{" "}
                    {item.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="detailsBillCard">
          <p>ORDER SUMMARY</p>

          <h2>Bill Summary</h2>

          <div className="detailsBillRow">
            <span>Subtotal</span>

            <strong>
              LKR {order.totalAmount}
            </strong>
          </div>

          <div className="detailsBillRow">
            <span>Delivery</span>

            <strong>Free</strong>
          </div>

          <div className="detailsBillDivider"></div>

          <div className="detailsGrandTotal">
            <span>Total</span>

            <strong>
              LKR {order.totalAmount}
            </strong>
          </div>

          <button
            className="detailsDownloadBtn"
            onClick={downloadBill}
          >
            <Download size={18} />
            Download Bill PDF
          </button>
        </aside>

      </section>

      <Footer />
    </div>
  );
}

export default OrderDetails;