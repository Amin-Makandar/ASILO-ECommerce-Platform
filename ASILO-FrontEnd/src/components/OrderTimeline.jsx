const stages = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED"];

export default function OrderTimeline({ status = "PENDING" }) {
  const activeIndex = Math.max(stages.indexOf(status), 0);

  return (
    <div className="order-timeline d-flex flex-wrap gap-3">
      {stages.map((stage, index) => (
        <div className="d-flex align-items-center gap-2" key={stage}>
          <span className={`timeline-dot ${index <= activeIndex ? "active" : ""}`} />
          <span className={`small fw-medium ${index <= activeIndex ? "text-dark" : "text-secondary"}`}>{stage}</span>
        </div>
      ))}
    </div>
  );
}
