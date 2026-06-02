import { useState } from "react";
import { m } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { formatCurrency } from "../utils/format";
import "../styles/productCard.css";

export default function ProductCard({ product }) {
  const MotionArticle = m.article;
  const navigate = useNavigate();

  const { isAuthenticated } = useAuth();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const productId = product?.id;
  const liked = productId ? isInWishlist(productId) : false;

  const [isLoading, setIsLoading] = useState(false);

  // 🔥 SAFE IMAGE HANDLING
  const getImageSrc = () => {
    if (!product?.imageUrl) {
      return "https://placehold.co/600x600?text=ASILO";
    }

    // Avoid modifying URLs (important fix)
    return product.imageUrl;
  };

  const handleNavigate = () => {
    if (!productId) return;
    navigate(`/product/${productId}`);
  };

  const handleAdd = async (e) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.info("Sign in to add items.");
      return;
    }

    setIsLoading(true);
    try {
      await addItem(productId, 1);
      toast.success("Added to cart");
    } catch {
      toast.error("Error adding item");
    } finally {
      setIsLoading(false);
    }
  };

  const handleWishlist = async (e) => {
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.info("Sign in first");
      return;
    }

    await toggleWishlist(product);
  };

  return (
    <MotionArticle
      className="product-card-ultra"
      onClick={handleNavigate}
      initial={false}   // ✅ FIX: prevents invisible cards
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
    >
      {/* IMAGE */}
      <div className="product-media-ultra">
        <img
          src={getImageSrc()}
          alt={product?.name}
          loading="lazy"
          referrerPolicy="no-referrer"   // ✅ FIX: prevents blocking
          onError={(e) => {
            e.target.onerror = null; // prevent infinite loop
            e.target.src = "https://placehold.co/600x600?text=ASILO";
          }}
        />

        <div className="media-overlay" />

        {/* Wishlist */}
        <button
          type="button"
          className="wishlist-btn-ultra"
          onClick={handleWishlist}
        >
          <i
            className={`bi ${
              liked ? "bi-heart-fill liked" : "bi-heart"
            }`}
          />
        </button>

        {/* Add */}
        <button
          type="button"
          className="add-btn-ultra"
          onClick={handleAdd}
        >
          {isLoading ? "..." : "+"}
        </button>
      </div>

      {/* CONTENT */}
      <div className="product-content-ultra">
        <span className="category">
          {product.category || "Category"}
        </span>

        <h6 className="title">
          {product.name || "Product name"}
        </h6>

        <p className="desc">
          {product.description || "No description available"}
        </p>

        <div className="footer">
          <span className="price">
            {formatCurrency(product.price || 0)}
          </span>
        </div>
      </div>
    </MotionArticle>
  );
}