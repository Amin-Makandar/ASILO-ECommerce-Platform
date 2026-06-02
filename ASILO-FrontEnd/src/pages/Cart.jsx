import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";

import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import SectionHeading from "../components/SectionHeading";

import {
  getCart,
  removeFromCart,
  updateQuantity,
} from "../services/cartService";


import { formatCurrency } from "../utils/format";

export default function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);

      const response = await getCart();

      const items =
        response?.items ||
        response?.data?.items ||
        response?.cartItems ||
        [];

      const totalAmount =
        response?.total ||
        response?.totalAmount ||
        response?.data?.total ||
        response?.data?.totalAmount ||
        0;

      setCartItems(items);
      setTotal(totalAmount);
    } catch {
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 OPTIMISTIC REMOVE
  const handleRemove = async (id) => {
    const prev = [...cartItems];
    const removed = cartItems.find(i => i.id === id);

    setCartItems(prev => prev.filter(i => i.id !== id));

    if (removed) {
      setTotal(t => t - removed.price * removed.quantity);
    }

    try {
      await removeFromCart(id);
      toast.success("Removed");
    } catch {
      setCartItems(prev);
      fetchCart();
      toast.error("Failed");
    }
  };

  // 🔥 OPTIMISTIC QUANTITY
  const handleQuantity = async (item, newQty) => {
    if (newQty < 1) return;

    const prev = [...cartItems];

    setCartItems(prev =>
      prev.map(i =>
        i.id === item.id ? { ...i, quantity: newQty } : i
      )
    );

    const diff = (newQty - item.quantity) * item.price;
    setTotal(t => t + diff);

    try {
      await updateQuantity(item.id, newQty);
    } catch {
      setCartItems(prev);
      fetchCart();
      toast.error("Update failed");
    }
  };

  const handleCheckout = async () => {
    // try {
    //   await placeOrder();
    //   toast.success("Order placed successfully");
    //   navigate("/orders");
    // } catch {
    //   toast.error("Checkout failed");
    // }
    navigate("/checkout");
  };

  if (loading) {
    return (
      <section className="container-xxl py-5">
        <LoadingState label="Loading your cart..." />
      </section>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <section className="container-xxl py-5">
        <SectionHeading
          eyebrow="Shopping cart"
          title="Your cart is empty"
          subtitle="Add some products to get started."
        />
        <EmptyState />
      </section>
    );
  }

  return (
    <section className="container-xxl px-3 px-lg-4 py-5">
      <SectionHeading
        eyebrow="Shopping cart"
        title="Review your items"
        subtitle="Carefully curated selections ready for checkout."
      />

      <div className="row g-4">
        {/* ITEMS */}
        <div className="col-lg-8">
          <div className="d-grid gap-3">

            <AnimatePresence>
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="premium-shell rounded-5 p-4"
                >
                  <div className="d-flex align-items-center gap-4">

                    {/* IMAGE */}
                    <div className="mini-media rounded-4">
                      <img
                        src={
                          item.imageUrl ||
                          "https://placehold.co/100x100"
                        }
                        alt={item.productName}
                      />
                    </div>

                    {/* INFO */}
                    <div className="flex-grow-1">
                      <h5>{item.productName}</h5>
                      <div className="text-secondary small">
                        {formatCurrency(item.price)} each
                      </div>
                    </div>

                    {/* QUANTITY */}
                    <div className="quantity-stepper d-flex align-items-center">

                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        className="btn border-0 px-3"
                        onClick={() =>
                          handleQuantity(item, item.quantity - 1)
                        }
                      >
                        -
                      </motion.button>

                      <motion.span layout className="px-2 fw-semibold">
                        {item.quantity}
                      </motion.span>

                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        className="btn border-0 px-3"
                        onClick={() =>
                          handleQuantity(item, item.quantity + 1)
                        }
                      >
                        +
                      </motion.button>
                    </div>

                    {/* PRICE */}
                    <motion.div layout className="fw-semibold">
                      {formatCurrency(item.price * item.quantity)}
                    </motion.div>

                    {/* REMOVE */}
                    <motion.button
                      whileTap={{ scale: 0.8 }}
                      className="btn btn-light text-danger border-0"
                      onClick={() => handleRemove(item.id)}
                    >
                      ✕
                    </motion.button>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

          </div>
        </div>

        {/* SUMMARY */}
        <div className="col-lg-4">
          <motion.div layout className="premium-shell rounded-5 p-4 sticky-top">
            <h4>Order summary</h4>

            <div className="d-flex justify-content-between">
              <span>Total</span>
              <motion.span layout>
                {formatCurrency(total)}
              </motion.span>
            </div>

            <button
              className="btn btn-dark w-100 mt-3"
              onClick={handleCheckout}
            >
              Checkout
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}