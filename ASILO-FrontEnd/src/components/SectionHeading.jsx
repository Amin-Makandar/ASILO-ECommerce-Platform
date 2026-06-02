export default function SectionHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
      <div>
        {eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}
        <h2 className="display-6 fw-semibold mb-2">{title}</h2>
        {subtitle && <p className="text-secondary mb-0">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
