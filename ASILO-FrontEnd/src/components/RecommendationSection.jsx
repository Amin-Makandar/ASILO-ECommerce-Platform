import { useRef } from "react";
import { m } from "framer-motion";
import ProductCard from "./ProductCard";
import "../styles/recommendation.css";

const MotionDiv = m.div;

export default function RecommendationSection({ products = [] }) {
  const scrollRef = useRef();

  if (!products.length) return null;

  const scroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = 300;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="recommendation-section container mt-5">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="recommendation-title">Recommended for you</h4>

        <div className="recommendation-controls">
          <button onClick={() => scroll("left")}>←</button>
          <button onClick={() => scroll("right")}>→</button>
        </div>
      </div>

      <div className="recommendation-scroll" ref={scrollRef}>
        {products.map((product) => (
          <MotionDiv
            key={product.id}
            className="recommendation-card-wrapper"
            whileHover={{ scale: 1.04, y: -4 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <div className="recommendation-card-glass">
              <ProductCard product={product} />
            </div>
          </MotionDiv>
        ))}
      </div>
    </section>
  );
}