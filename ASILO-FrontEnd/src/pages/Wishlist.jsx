import { m, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";

import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

import "../styles/wishlist.css";

const MotionDiv = m.div;

export default function Wishlist() {
  const { wishlist, loading, toggleWishlist } = useWishlist();
  const { addItem } = useCart();

  const handleRemove = async (product) => {
    try {
      await toggleWishlist(product);
      toast.success("Removed");
    } catch {
      toast.error("Failed");
    }
  };

  const handleMoveToCart = async (product) => {
    try {
      await addItem(product.id, 1);
      await toggleWishlist(product);
      toast.success("Moved to cart 🛒");
    } catch {
      toast.error("Failed");
    }
  };

  if (loading) {
    return (
      <section className="wishlist-page">
        <LoadingState label="Loading your wishlist…" />
      </section>
    );
  }

  if (!wishlist?.length) {
    return (
      <section className="wishlist-page">
        <SectionHeading
          eyebrow="Wishlist"
          title="Your wishlist is empty"
          subtitle="Save products you love."
        />
        <EmptyState />
      </section>
    );
  }

  return (
    <section className="wishlist-page">
      <div className="wishlist-container">
        <SectionHeading
          eyebrow="Wishlist"
          title="Saved for later"
          subtitle="Your curated premium collection."
        />

        <div className="wishlist-grid">
          <AnimatePresence>
            {wishlist.map((item, index) => (
              <MotionDiv
                key={item.id}
                className="wishlist-item"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
              >
                <div className="wishlist-card-wrapper">
                  
                  {/* PRODUCT */}
                  <ProductCard product={item} />

                  {/* HOVER ACTIONS */}
                  <div className="wishlist-overlay">
                    <button
                      className="overlay-btn primary"
                      onClick={() => handleMoveToCart(item)}
                    >
                      🛒 Move to Cart
                    </button>

                    <button
                      className="overlay-btn secondary"
                      onClick={() => handleRemove(item)}
                    >
                      Remove
                    </button>
                  </div>

                </div>
              </MotionDiv>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}