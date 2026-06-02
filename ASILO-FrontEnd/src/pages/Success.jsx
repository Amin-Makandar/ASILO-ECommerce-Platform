import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import confetti from "canvas-confetti";

import "../styles/success.css";

export default function Success() {
  const navigate = useNavigate();
  const location = useLocation();

  const orderId = location?.state?.orderId || "N/A";
  const total = location?.state?.total || 0;

  useEffect(() => {
    // 🔒 Prevent direct access
    if (!location.state) {
      navigate("/");
      return;
    }

    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });

    const timer = setTimeout(() => {
      navigate("/orders");
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate, location]);

  return (
    <section className="success-page">

      <motion.div
        className="success-card"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
      >

        <div className="success-icon">🎉</div>

        <h2>Payment Successful</h2>
        <p className="text-muted">
          Your order has been placed successfully.
        </p>

        <div className="success-info mt-4">
          <div className="info-row">
            <span>Order ID</span>
            <strong>#{orderId}</strong>
          </div>

          <div className="info-row">
            <span>Total Paid</span>
            <strong>₹{total}</strong>
          </div>
        </div>

        <div className="invoice-box mt-4">
          <div className="fw-semibold mb-2">Invoice Summary</div>

          <div className="d-flex justify-content-between small">
            <span>Status</span>
            <span>Paid ✅</span>
          </div>

          <div className="d-flex justify-content-between small">
            <span>Delivery</span>
            <span>Processing</span>
          </div>

          <hr />

          <div className="d-flex justify-content-between fw-semibold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>

        <div className="mt-4 d-flex gap-3 justify-content-center">
          <button
            className="btn btn-dark rounded-pill px-4"
            onClick={() => navigate("/orders")}
          >
            View Orders
          </button>

          <button
            className="btn btn-outline-dark rounded-pill px-4"
            onClick={() => navigate("/")}
          >
            Shop More
          </button>
        </div>

        <div className="small text-muted mt-3">
          Redirecting in 5 seconds...
        </div>

      </motion.div>
    </section>
  );
}