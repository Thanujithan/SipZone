import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Download,
  PackageCheck,
  MapPin,
  Phone,
  CreditCard,
  Clock3,
  ShoppingBag,
  Home,
  Coffee,
} from "lucide-react";

import jsPDF from "jspdf";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import "./OrderSuccess.css";

function OrderSuccess() {
  const [order] = useState(() => {
    const savedOrder = localStorage.getItem(
      "sipzone-last-order"
    );

    if (!savedOrder) {
      return null;
    }

    try {
      return JSON.parse(savedOrder);
    } catch (error) {
      console.error(
        "Invalid order data:",
        error
      );

      return null;
    }
  });

  /* ==========================================
     DATE FORMAT
  ========================================== */

  const formatDate = (date) => {
    if (!date) {
      return "N/A";
    }

    return new Date(date).toLocaleString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  /* ==========================================
     DOWNLOAD PDF BILL
  ========================================== */

  const downloadBill = () => {
    if (!order) {
      return;
    }

    const pdf = new jsPDF();

    const orderId = order._id
      ? order._id.slice(-8).toUpperCase()
      : "ORDER";

    /* HEADER */

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(24);

    pdf.text("SipZone", 20, 22);

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");

    pdf.text(
      "Coffee & Fresh Juice",
      20,
      29
    );

    pdf.setDrawColor(255, 138, 0);
    pdf.setLineWidth(1);

    pdf.line(20, 35, 190, 35);

    /* TITLE */

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);

    pdf.text(
      "ORDER RECEIPT",
      20,
      48
    );

    pdf.setFontSize(10);
    pdf.setFont(
      "helvetica",
      "normal"
    );

    pdf.text(
      `Order ID: #${orderId}`,
      20,
      58
    );

    pdf.text(
      `Order Date: ${formatDate(
        order.createdAt
      )}`,
      20,
      65
    );

    pdf.text(
      `Status: ${order.status || "Pending"}`,
      20,
      72
    );

    /* CUSTOMER DETAILS */

    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.setFontSize(12);

    pdf.text(
      "Delivery Details",
      20,
      87
    );

    pdf.setFont(
      "helvetica",
      "normal"
    );

    pdf.setFontSize(10);

    pdf.text(
      `Phone: ${order.phone || "N/A"}`,
      20,
      97
    );

    const address =
      order.deliveryAddress ||
      "N/A";

    const addressLines =
      pdf.splitTextToSize(
        `Address: ${address}`,
        165
      );

    pdf.text(
      addressLines,
      20,
      104
    );

    let y =
      104 +
      addressLines.length * 6 +
      8;

    /* PAYMENT */

    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.text(
      "Payment Method",
      20,
      y
    );

    pdf.setFont(
      "helvetica",
      "normal"
    );

    pdf.text(
      order.paymentMethod ||
        "Cash on Delivery",
      70,
      y
    );

    y += 15;

    /* ORDER ITEMS TITLE */

    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.setFontSize(12);

    pdf.text(
      "Order Items",
      20,
      y
    );

    y += 10;

    /* TABLE HEAD */

    pdf.setFontSize(9);

    pdf.text(
      "Item",
      20,
      y
    );

    pdf.text(
      "Qty",
      115,
      y
    );

    pdf.text(
      "Price",
      140,
      y
    );

    pdf.text(
      "Total",
      170,
      y
    );

    y += 4;

    pdf.line(
      20,
      y,
      190,
      y
    );

    y += 8;

    /* ITEMS */

    pdf.setFont(
      "helvetica",
      "normal"
    );

    order.items?.forEach(
      (item) => {
        if (y > 260) {
          pdf.addPage();
          y = 25;
        }

        const itemName =
          pdf.splitTextToSize(
            item.name,
            80
          );

        pdf.text(
          itemName,
          20,
          y
        );

        pdf.text(
          String(
            item.quantity
          ),
          118,
          y
        );

        pdf.text(
          `LKR ${item.price}`,
          140,
          y
        );

        pdf.text(
          `LKR ${
            item.price *
            item.quantity
          }`,
          170,
          y
        );

        y +=
          Math.max(
            itemName.length * 5,
            7
          );
      }
    );

    y += 5;

    pdf.line(
      20,
      y,
      190,
      y
    );

    y += 12;

    /* TOTAL */

    pdf.setFont(
      "helvetica",
      "bold"
    );

    pdf.setFontSize(13);

    pdf.text(
      "Grand Total",
      125,
      y
    );

    pdf.text(
      `LKR ${order.totalAmount}`,
      165,
      y
    );

    y += 22;

    /* FOOTER */

    pdf.setFont(
      "helvetica",
      "normal"
    );

    pdf.setFontSize(9);

    pdf.text(
      "Thank you for ordering from SipZone!",
      20,
      y
    );

    pdf.text(
      "Freshly Brewed. Naturally Blended.",
      20,
      y + 6
    );

    pdf.save(
      `SipZone-Bill-${orderId}.pdf`
    );
  };

  /* ==========================================
     NO ORDER
  ========================================== */

  if (!order) {
    return (
      <div className="orderSuccessPage">
        <Navbar />

        <div className="noOrderFound">
          <ShoppingBag size={50} />

          <h2>
            No Recent Order Found
          </h2>

          <p>
            Place an order first to view
            your confirmation.
          </p>

          <Link
            to="/menu"
            className="successPrimaryBtn"
          >
            Explore Menu
          </Link>
        </div>

        <Footer />
      </div>
    );
  }

  const shortOrderId =
    order._id
      ?.slice(-8)
      .toUpperCase();

  return (
    <div className="orderSuccessPage">

      <Navbar />

      {/* ==================================
          HERO
      ================================== */}

      <section className="successHero">

        <div className="successHeroGlow"></div>

        <div className="successIconLarge">
          <CheckCircle2
            size={54}
            strokeWidth={1.7}
          />
        </div>

        <p className="successTag">
          ORDER CONFIRMED
        </p>

        <h1>
          Your Order Is{" "}
          <span>On Its Way!</span>
        </h1>

        <p className="successDescription">
          Thanks for choosing SipZone.
          Your drinks are now being
          prepared with care.
        </p>

        <div className="successOrderNumber">
          Order #
          {shortOrderId}
        </div>

      </section>

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <section className="successContainer">

        {/* LEFT */}

        <div className="successMain">

          {/* ORDER STATUS */}

          <div className="successPanel">

            <div className="successPanelHeader">

              <div>
                <p>
                  ORDER STATUS
                </p>

                <h2>
                  Order Confirmation
                </h2>
              </div>

              <span className="successStatus">
                {order.status ||
                  "Pending"}
              </span>

            </div>

            <div className="statusTimeline">

              <div className="timelineItem active">

                <div className="timelineIcon">
                  <PackageCheck
                    size={20}
                  />
                </div>

                <div>
                  <strong>
                    Order Placed
                  </strong>

                  <span>
                    Your order has been
                    received
                  </span>
                </div>

              </div>

              <div className="timelineLine"></div>

              <div className="timelineItem">

                <div className="timelineIcon">
                  <Coffee
                    size={20}
                  />
                </div>

                <div>
                  <strong>
                    Preparing
                  </strong>

                  <span>
                    Your drinks will be
                    prepared shortly
                  </span>
                </div>

              </div>

              <div className="timelineLine"></div>

              <div className="timelineItem">

                <div className="timelineIcon">
                  <MapPin
                    size={20}
                  />
                </div>

                <div>
                  <strong>
                    Delivery
                  </strong>

                  <span>
                    Ready for your
                    doorstep
                  </span>
                </div>

              </div>

            </div>

          </div>

          {/* ITEMS */}

          <div className="successPanel">

            <div className="successPanelHeader">

              <div>
                <p>
                  YOUR ORDER
                </p>

                <h2>
                  Order Items
                </h2>
              </div>

              <span className="orderItemsCount">
                {order.items?.reduce(
                  (total, item) =>
                    total +
                    item.quantity,
                  0
                )}{" "}
                Items
              </span>

            </div>

            <div className="successItems">

              {order.items?.map(
                (item, index) => (
                  <div
                    className="successItem"
                    key={`${item.productId}-${index}`}
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="successItemInfo">

                      <h3>
                        {item.name}
                      </h3>

                      <span>
                        Quantity:{" "}
                        {item.quantity}
                      </span>

                    </div>

                    <strong>
                      LKR{" "}
                      {item.price *
                        item.quantity}
                    </strong>

                  </div>
                )
              )}

            </div>

          </div>

        </div>

        {/* RIGHT BILL */}

        <aside className="billCard">

          <p className="billTag">
            ORDER SUMMARY
          </p>

          <h2>
            Your Bill
          </h2>

          <div className="billOrderId">
            <span>Order ID</span>

            <strong>
              #{shortOrderId}
            </strong>
          </div>

          <div className="billInfoRow">

            <Clock3 size={17} />

            <div>
              <span>
                Order Date
              </span>

              <strong>
                {formatDate(
                  order.createdAt
                )}
              </strong>
            </div>

          </div>

          <div className="billInfoRow">

            <Phone size={17} />

            <div>
              <span>
                Phone
              </span>

              <strong>
                {order.phone}
              </strong>
            </div>

          </div>

          <div className="billInfoRow">

            <MapPin size={17} />

            <div>
              <span>
                Delivery Address
              </span>

              <strong>
                {
                  order.deliveryAddress
                }
              </strong>
            </div>

          </div>

          <div className="billInfoRow">

            <CreditCard
              size={17}
            />

            <div>
              <span>
                Payment Method
              </span>

              <strong>
                {
                  order.paymentMethod
                }
              </strong>
            </div>

          </div>

          <div className="billDivider"></div>

          <div className="billPriceRow">
            <span>
              Subtotal
            </span>

            <strong>
              LKR{" "}
              {order.totalAmount}
            </strong>
          </div>

          <div className="billPriceRow">
            <span>
              Delivery
            </span>

            <strong>
              Free
            </strong>
          </div>

          <div className="billDivider"></div>

          <div className="billTotal">

            <span>
              Total
            </span>

            <strong>
              LKR{" "}
              {order.totalAmount}
            </strong>

          </div>

          <button
            className="downloadBillBtn"
            onClick={downloadBill}
          >
            <Download size={18} />
            Download Bill PDF
          </button>

        </aside>

      </section>

      {/* ==================================
          ACTIONS
      ================================== */}

      <div className="successBottomActions">

        <Link
          to="/menu"
          className="successPrimaryBtn"
        >
          <ShoppingBag size={17} />

          Order More
        </Link>

        <Link
          to="/profile"
          className="successOutlineBtn"
        >
          <PackageCheck size={17} />

          View My Orders
        </Link>

        <Link
          to="/"
          className="successOutlineBtn"
        >
          <Home size={17} />

          Back Home
        </Link>

      </div>

      <Footer />

    </div>
  );
}

export default OrderSuccess;