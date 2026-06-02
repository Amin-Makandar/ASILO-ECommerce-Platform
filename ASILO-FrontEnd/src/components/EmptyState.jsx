export default function EmptyState({ icon = "bi-inbox", title, description, action }) {
  return (
    <div className="premium-shell rounded-5 p-5 text-center">
      <div className="empty-icon mx-auto mb-3">
        <i className={`bi ${icon}`} />
      </div>
      <h3 className="h4 fw-semibold mb-2">{title}</h3>
      <p className="text-secondary mb-4">{description}</p>
      {action}
    </div>
  );
}
