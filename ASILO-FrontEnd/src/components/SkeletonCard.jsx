import "../styles/skeleton.css";

export default function SkeletonCard() {
  return (
    <div className="skeleton-card">
      {/* Image */}
      <div className="skeleton skeleton-img"></div>

      {/* Content */}
      <div className="p-3">
        <div className="skeleton skeleton-text small mb-2"></div>
        <div className="skeleton skeleton-text title mb-2"></div>
        <div className="skeleton skeleton-text desc mb-3"></div>

        <div className="d-flex justify-content-between align-items-center">
          <div className="skeleton skeleton-price"></div>
          <div className="skeleton skeleton-btn"></div>
        </div>
      </div>
    </div>
  );
}