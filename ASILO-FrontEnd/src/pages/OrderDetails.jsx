import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import OrderTimeline from "../components/OrderTimeline";
import SectionHeading from "../components/SectionHeading";

import { getOrderById } from "../services/orderService";
import { reorder } from "../services/cartService";

import { formatCurrency, formatDate } from "../utils/format";

import "../styles/orders.css";

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrderById(id)
      .then(setOrder)
      .finally(() => setLoading(false));
  }, [id]);

  // ✅ BUY AGAIN HANDLER
  const handleBuyAgain = async () => {
    try {
      await reorder(order.orderId);
      toast.success("Items added to cart");
      navigate("/cart");
    } catch (err) {
      toast.error("Failed to reorder");
    }
  };

  return (
    <section className="container-xxl px-3 px-lg-4 py-5">
      <SectionHeading
        eyebrow="Order detail"
        title={`Order #${id}`}
        subtitle="Detailed breakdown of your order."
      />

      {/* 🔄 Loading */}
      {loading && <LoadingState label="Loading order details…" />}

      {/* ❌ Not Found */}
      {!loading && !order && (
        <EmptyState
          icon="bi-receipt"
          title="Order not found"
          description="This order could not be loaded."
          action={
            <Link className="btn btn-dark rounded-pill px-4" to="/orders">
              Back to orders
            </Link>
          }
        />
      )}

      {/* ✅ Order Found */}
      {!loading && order && (
        <div className="row g-4">
          {/* LEFT */}
          <div className="col-lg-8">
            <div className="premium-shell rounded-5 p-4 p-lg-5">
              {/* HEADER */}
              <div className="d-flex flex-wrap justify-content-between gap-3 mb-4">
                <div>
                  <div className="small text-secondary mb-1">Placed on</div>
                  <div className="fw-semibold">
                    {formatDate(order.createdAt)}
                  </div>
                </div>

                <div>
                  <div className="small text-secondary mb-1">
                    Order total
                  </div>
                  <div className="fw-semibold">
                    {formatCurrency(order.total)}
                  </div>
                </div>
              </div>

              {/* TIMELINE */}
              <OrderTimeline status={order.status} />

              {/* 🛒 BUY AGAIN BUTTON */}
              <div className="mt-3">
                <button
                  className="btn btn-dark rounded-pill w-100"
                  onClick={handleBuyAgain}
                >
                  Buy Again
                </button>
              </div>

              {/* ITEMS */}
              <div className="mt-4 d-grid gap-3">
                {(order.items || []).map((item, index) => (
                  <div
                    className="premium-shell rounded-4 p-3 d-flex align-items-center gap-3 cursor-pointer"
                    key={`${item.productId}-${index}`}
                    onClick={() =>
                      navigate(`/product/${item.productId}`)
                    }
                    style={{ cursor: "pointer" }}
                  >
                    {/* 🖼️ IMAGE */}
                    <div className="mini-media rounded-3">
                      <img
                        src={item.imageUrl}
                        alt={item.productName}
                        onError={(e) => {
                          e.target.src = "/placeholder.png";
                        }}
                      />
                    </div>

                    {/* 📦 INFO */}
                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {item.productName}
                      </div>

                      <div className="small text-secondary">
                        Quantity {item.quantity}
                      </div>

                      <div className="small text-muted">
                        Category: {item.category}
                      </div>
                    </div>

                    {/* 💰 PRICE */}
                    <div className="fw-semibold">
                      {formatCurrency(
                        item.price * item.quantity
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-lg-4">
            <div className="premium-shell rounded-5 p-4">
              <h3 className="h4 fw-semibold mb-3">
                Need anything else?
              </h3>

              <p className="text-secondary mb-4">
                Continue shopping or explore more products.
              </p>

              <div className="d-grid gap-2">
                <Link className="btn btn-dark rounded-pill" to="/">
                  Continue shopping
                </Link>

                <Link
                  className="btn btn-light rounded-pill shadow-sm border-0"
                  to="/orders"
                >
                  Back to orders
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}