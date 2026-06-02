import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { m } from "framer-motion";
import { toast } from "react-toastify";

import SectionHeading from "../components/SectionHeading";
import LoadingState from "../components/LoadingState";

import { getCart } from "../services/cartService";
import { placeOrder } from "../services/orderService";
import { formatCurrency } from "../utils/format";

import "../styles/checkout.css";

export default function Checkout() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    city: "",
    pincode: "",
    fullAddress: "",
  });

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const res = await getCart();
      const data = res?.data || res;

      setCartItems(data?.items || []);
      setTotal(data?.totalAmount || data?.total || 0);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = async () => {
    if (processing) return;

    if (!cartItems.length) {
      toast.error("Cart is empty");
      return;
    }

    if (!address.name || !address.fullAddress) {
      toast.error("Fill address");
      return;
    }

    setProcessing(true);

    try {
      const orderId = await placeOrder();

      if (!orderId) throw new Error("Order ID missing");

      navigate(`/checkout/payment/${orderId}`, {
        state: { address, total, cartItems },
      });

    } catch (err) {
      console.error(err);
      toast.error("Checkout failed");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <LoadingState label="Preparing checkout..." />;

  return (
    <section className="container-xxl py-5 checkout-page">

      <SectionHeading
        eyebrow="Checkout"
        title="Secure Checkout"
        subtitle="Review items and complete your order"
      />

      <div className="row g-5">

        <div className="col-lg-7">
          <div className="premium-shell p-4 rounded-5">
            <h5 className="mb-4">🛒 Items in your cart</h5>

            {cartItems.map((item) => (
              <div key={item.id} className="checkout-item d-flex gap-3 mb-3">
                <img src={item.imageUrl || "https://placehold.co/80"} className="checkout-img" />

                <div className="flex-grow-1">
                  <div className="fw-semibold">{item.productName}</div>
                  <div className="small text-muted">
                    {formatCurrency(item.price)} × {item.quantity}
                  </div>
                </div>

                <div className="fw-bold">
                  {formatCurrency(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-5">

          <div className="premium-shell p-4 rounded-5 mb-4">
            <h5 className="mb-3">📍 Delivery Details</h5>

            {Object.keys(address).map((key) => (
              <input
                key={key}
                className="form-control premium-input mb-2"
                placeholder={key.toUpperCase()}
                value={address[key]}
                onChange={(e) =>
                  setAddress({ ...address, [key]: e.target.value })
                }
              />
            ))}
          </div>

          <m.div className="premium-shell p-4 rounded-5 sticky-summary">
            <h5>🧾 Order Summary</h5>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatCurrency(total)}</span>
            </div>

            <div className="summary-row text-muted">
              <span>Delivery</span>
              <span>FREE</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total</span>
              <strong>{formatCurrency(total)}</strong>
            </div>

            <button
              className="btn premium-btn w-100 mt-4 py-3"
              onClick={handleContinue}
              disabled={processing}
            >
              {processing ? "Processing..." : "Continue to Payment →"}
            </button>

          </m.div>
        </div>
      </div>
    </section>
  );
}