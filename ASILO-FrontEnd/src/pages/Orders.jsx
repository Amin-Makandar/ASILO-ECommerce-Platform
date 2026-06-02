import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import OrderTimeline from "../components/OrderTimeline";
import SectionHeading from "../components/SectionHeading";
import { formatCurrency, formatDate } from "../utils/format";
import { getOrders, cancelOrder, payOrder } from "../services/orderService";


import "../styles/orders.css";

export default function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelingId, setCancelingId] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await getOrders();
      setOrders(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  /* ================= CANCEL ORDER ================= */
  const handleCancel = async (id) => {
    setCancelingId(id);

    try {
      await cancelOrder(id);
      toast.success("Order cancelled");
      await loadOrders(); // refresh
    } catch {
      toast.error("Cannot cancel this order");
    } finally {
      setCancelingId(null);
    }
  };

  /* ================= STATUS CHECK ================= */
  const canCancel = (status) => {
    return !["DELIVERED", "CANCELLED"].includes(status);
  };
   
  /* ================= PAY NOW ================= */
  const handlePayment = async (orderId) => {
  try {
    await payOrder(orderId);

    toast.success("Payment successful");

    // 🔥 refresh orders
    const updatedOrders = await getOrders();
    setOrders(updatedOrders);

  } catch (err) {
    toast.error("Payment failed");
  }
};

  return (
    <section className="container-xxl px-3 px-lg-4 py-5">
      <SectionHeading
        eyebrow="Orders"
        title="Order history"
        subtitle="Track all your purchases with detailed order status and timeline."
      />

      {loading && <LoadingState label="Loading orders…" />}

      {!loading && orders.length === 0 && (
        <EmptyState
          icon="bi-box2"
          title="No orders yet"
          description="Place your first order to see it here."
          action={
            <Link className="btn btn-dark rounded-pill px-4" to="/">
              Browse products
            </Link>
          }
        />
      )}

      {!loading && orders.length > 0 && (
        <div className="orders-container">
          {orders.map((order) => (
            <article
              key={order.orderId}
              className="premium-shell rounded-5 p-4 order-card"
            >
              <div className="d-flex flex-column flex-lg-row justify-content-between gap-4">

                {/* LEFT SIDE */}
                <div>
                  <div className="order-header mb-2">
                    <h3 className="order-id">
                      Order #{order.orderId}
                    </h3>
                    <span className="badge rounded-pill text-bg-light px-3 py-2">
                      {formatDate(order.createdAt)}
                    </span>
                  </div>

                  <p className="order-total mb-3">
                    Total {formatCurrency(order.total)}
                  </p>

                  <OrderTimeline status={order.status} />
                </div>

                {/* RIGHT SIDE ACTIONS */}
                <div className="d-flex align-items-center gap-2 flex-wrap">

                  {/* VIEW DETAILS */}
                  <button
                    className="btn btn-light rounded-pill border-0 shadow-sm px-4"
                    type="button"
                    onClick={() => navigate(`/orders/${order.orderId}`)}
                  >
                    View details
                  </button>

                  {/* ✅ PAY NOW BUTTON */}
                    {order.paymentStatus !== "PAID" &&
                      order.status !== "CANCELLED" && (
                        <button
                          className="btn btn-dark rounded-pill px-4"
                          onClick={() => handlePayment(order.orderId)}
                        >
                          Pay Now
                        </button>
                    )}

                  {/* CANCEL BUTTON */}
                  {canCancel(order.status) && (
                    <button
                      className="btn btn-danger rounded-pill px-4"
                      onClick={() => handleCancel(order.orderId)}
                      disabled={cancelingId === order.orderId}
                    >
                      {cancelingId === order.orderId
                        ? "Cancelling..."
                        : "Cancel"}
                    </button>
                  )}

                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}