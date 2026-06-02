export default function LoadingState({ label = "Loading…" }) {
  return (
    <div className="premium-shell rounded-5 p-5 text-center">
      <div className="spinner-border text-dark" role="status" />
      <p className="text-secondary mt-3 mb-0">{label}</p>
    </div>
  );
}
