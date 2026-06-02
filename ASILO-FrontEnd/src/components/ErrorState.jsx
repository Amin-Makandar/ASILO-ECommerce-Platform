export default function ErrorState({ title = "Unable to load data", message, onRetry }) {
  return (
    <div className="premium-shell rounded-5 p-5 text-center">
      <div className="empty-icon mx-auto mb-3">
        <i className="bi bi-exclamation-circle" />
      </div>
      <h3 className="h4 fw-semibold mb-2">{title}</h3>
      <p className="text-secondary mb-4">{message}</p>
      {onRetry && (
        <button className="btn btn-dark rounded-pill px-4" type="button" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
