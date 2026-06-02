import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getProducts, getProductById } from "../services/productService";
import { formatCurrency } from "../utils/format";
import { trackRecentlyViewed } from "../utils/storage";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      try {
        if (!id || id === "undefined") {
          setProduct(null);
          setLoading(false);
          return;
        }

        const [item, fallbackRecommendations] = await Promise.all([
          getProductById(id),
          getProducts({ page: 0, size: 4, sortBy: "id", direction: "desc" }),
        ]);

        setProduct(item);
        setRecommendations(fallbackRecommendations.content.filter((entry) => String(entry.id) !== String(id)).slice(0, 4));
        trackRecentlyViewed(item);
      } catch {
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) {
    return (
      <section className="container-xxl px-3 px-lg-4 py-5">
        <LoadingState label="Loading product details…" />
      </section>
    );
  }

  if (!product) {
    return (
      <section className="container-xxl px-3 px-lg-4 py-5">
        <EmptyState
          icon="bi-box-seam"
          title="Product not found"
          description="The product may have been removed or the URL is invalid."
          action={
            <button className="btn btn-dark rounded-pill px-4" type="button" onClick={() => navigate("/")}>
              Return to store
            </button>
          }
        />
      </section>
    );
  }

  const imageSrc =
    product?.imageUrl && /^https?:\/\//i.test(product.imageUrl)
      ? product.imageUrl
      : `https://placehold.co/900x900/f5f5f7/1d1d1f?text=${encodeURIComponent(product?.name || "ASILO")}`;

  const liked = isInWishlist(product.id);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.info("Sign in to add items to your cart.");
      navigate("/login");
      return;
    }

    try {
      await addItem(product.id, quantity);
      toast.success("Added to cart");
    } catch {
      toast.error("Could not add this item.");
    }
  };

  const handleToggleWishlist = async () => {
    if (!isAuthenticated) {
      toast.info("Sign in to save products.");
      navigate("/login");
      return;
    }

    try {
      await toggleWishlist(product);
      toast.success(liked ? "Removed from wishlist" : "Added to wishlist");
    } catch {
      toast.error("Wishlist action failed.");
    }
  };

  return (
    <>
      <section className="container-xxl px-3 px-lg-4 py-5">
        <div className="premium-shell rounded-5 p-4 p-lg-5">
          <div className="row g-5 align-items-start">
            <div className="col-lg-6">
              <div className="product-detail-media rounded-5 p-4 p-lg-5 position-relative">
                <button className="btn wishlist-fab" type="button" onClick={handleToggleWishlist}>
                  <i className={`bi ${liked ? "bi-heart-fill text-danger" : "bi-heart"}`} />
                </button>
                <img className="img-fluid" src={imageSrc} alt={product.name} />
              </div>
            </div>

            <div className="col-lg-6">
              <div className="eyebrow mb-3">{product.category || "Product detail"}</div>
              <h1 className="display-5 fw-semibold mb-3">{product.name}</h1>
              <p className="lead text-secondary mb-4">{product.description}</p>

              <div className="premium-shell rounded-4 p-4 mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-secondary">Price</span>
                  <strong className="fs-3">{formatCurrency(product.price)}</strong>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-secondary">Availability</span>
                  <span className="badge rounded-pill text-bg-light px-3 py-2">{product.quantity} units</span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3 mb-4">
                <span className="text-secondary">Quantity</span>
                <div className="d-inline-flex align-items-center rounded-pill quantity-stepper">
                  <button className="btn border-0" type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
                    <i className="bi bi-dash" />
                  </button>
                  <span className="px-3 fw-semibold">{quantity}</span>
                  <button className="btn border-0" type="button" onClick={() => setQuantity((value) => Math.min(product.quantity || value + 1, value + 1))}>
                    <i className="bi bi-plus" />
                  </button>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-3">
                <button className="btn btn-dark btn-lg rounded-pill px-4" type="button" onClick={handleAddToCart}>
                  Add to cart
                </button>
                <button className="btn btn-light btn-lg rounded-pill px-4 border-0 shadow-sm" type="button" onClick={handleToggleWishlist}>
                  {liked ? "Saved" : "Save for later"}
                </button>
                <Link className="btn btn-light btn-lg rounded-pill px-4 border-0 shadow-sm" to="/cart">
                  Go to cart
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-xxl px-3 px-lg-4 pb-5">
        <SectionHeading eyebrow="More to explore" title="Customers also looked at" />
        <div className="row g-4">
          {recommendations.filter((item) => item?.id).map((item) => (
            <div className="col-sm-6 col-xl-3" key={item.id}>
              <ProductCard product={item} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
