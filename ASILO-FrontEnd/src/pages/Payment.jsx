import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

import { payOrder } from "../services/orderService";
import { formatCurrency } from "../utils/format";

import "../styles/payment.css";

export default function Payment() {

  // ✅ FIRST define everything
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ THEN useEffect
  useEffect(() => {
    if (!id || !location.state) {
      navigate("/checkout");
    }
  }, [id, location, navigate]);

  const [method, setMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);

  const [upi, setUpi] = useState("");
  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
  });

  const [showRazorpay, setShowRazorpay] = useState(false);
  const [processing, setProcessing] = useState(false);

  const total = location?.state?.total ?? 0;
  const cartItems = Array.isArray(location?.state?.cartItems)
    ? location.state.cartItems
    : [];

  // ================= PAYMENT =================
  const handlePayment = () => {
    if (!id) {
      toast.error("Invalid order");
      return;
    }

    if (method === "UPI" && !upi) {
      toast.error("Enter UPI ID");
      return;
    }

    if (
      method === "CARD" &&
      (!card.number || !card.expiry || !card.cvv)
    ) {
      toast.error("Fill card details");
      return;
    }

    setShowRazorpay(true);
  };

  // ================= FAKE RAZORPAY =================
  const handleFakeSuccess = async () => {
    setProcessing(true);

    try {
      await payOrder(id);

      setTimeout(() => {
        toast.success("Payment successful 🎉");

        navigate("/success", {
          state: {
            orderId: id,
            total: total,
          },
        });
      }, 1200);

    } catch (err) {
      console.error(err);
      toast.error("Payment failed");
      setProcessing(false);
    }
  };

  return (
    <section className="payment-page">

      <motion.div
        className="payment-card-premium"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <h3 className="text-center mb-4">Complete Payment</h3>

        {/* SUMMARY */}
        <div className="payment-summary mb-4">
          {cartItems.slice(0, 2).map((item) => (
            <div key={item.id} className="d-flex justify-content-between small mb-1">
              <span>{item.productName}</span>
              <span>{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}

          {cartItems.length > 2 && (
            <div className="small text-muted">
              +{cartItems.length - 2} more items
            </div>
          )}

          <div className="d-flex justify-content-between mt-2 fw-semibold">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>

        {/* METHODS */}
        <div className="payment-methods">
          {[
            { key: "UPI", label: "UPI (GPay / PhonePe)", icon: "bi-phone" },
            { key: "CARD", label: "Card Payment", icon: "bi-credit-card" },
            { key: "COD", label: "Cash on Delivery", icon: "bi-cash" },
          ].map((item) => (
            <div
              key={item.key}
              className={`payment-option ${method === item.key ? "active" : ""}`}
              onClick={() => setMethod(item.key)}
            >
              <i className={`bi ${item.icon}`} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        {/* INPUTS */}
        <div className="mt-4">
          {method === "UPI" && (
            <input
              className="form-control premium-input"
              placeholder="Enter UPI ID"
              value={upi}
              onChange={(e) => setUpi(e.target.value)}
            />
          )}

          {method === "CARD" && (
            <>
              <input
                className="form-control premium-input mb-2"
                placeholder="Card Number"
                value={card.number}
                onChange={(e) => setCard({ ...card, number: e.target.value })}
              />
              <input
                className="form-control premium-input mb-2"
                placeholder="Expiry"
                value={card.expiry}
                onChange={(e) => setCard({ ...card, expiry: e.target.value })}
              />
              <input
                className="form-control premium-input"
                placeholder="CVV"
                value={card.cvv}
                onChange={(e) => setCard({ ...card, cvv: e.target.value })}
              />
            </>
          )}

          {method === "COD" && (
            <div className="text-muted small">
              Pay with cash when delivered.
            </div>
          )}
        </div>

        {/* BUTTON */}
        <button
          className="btn btn-dark w-100 mt-4 rounded-pill py-3"
          onClick={handlePayment}
        >
          Pay {formatCurrency(total)}
        </button>

      </motion.div>

      {/* FAKE RAZORPAY */}
      {showRazorpay && (
        <div className="razorpay-overlay">
          <motion.div
            className="razorpay-modal"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
          >
            <h4>Razorpay Secure Payment</h4>

            <p className="small text-muted">Order ID: {id}</p>
            <h5>{formatCurrency(total)}</h5>

            {!processing ? (
              <>
                <button
                  className="btn btn-success w-100 mb-2"
                  onClick={handleFakeSuccess}
                >
                  Simulate Success
                </button>

                <button
                  className="btn btn-outline-danger w-100"
                  onClick={() => setShowRazorpay(false)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <div className="text-center">
                <div className="spinner-border mb-2"></div>
                <p>Processing...</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}