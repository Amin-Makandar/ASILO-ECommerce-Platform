const footerGroups = [
  {
    title: "Shop",
    links: ["New arrivals", "Best sellers", "Premium picks", "Gift cards"],
  },
  {
    title: "Support",
    links: ["Help center", "Returns", "Delivery", "Track order"],
  },
  {
    title: "Business",
    links: ["Sell on Asilo", "Analytics", "Partnerships", "Admin tools"],
  },
  {
    title: "About",
    links: ["Our story", "Design system", "Sustainability", "Careers"],
  },
];

export default function Footer() {
  return (
    <footer className="pt-5 pb-4">
      <div className="container-xxl px-3 px-lg-4">
        <div className="premium-shell footer-shell rounded-5 p-4 p-lg-5">
          <div className="row g-4 align-items-start">
            <div className="col-lg-4">
              <div className="eyebrow mb-3">ASILO</div>
              <h2 className="display-6 fw-semibold text-dark mb-3">Retail infrastructure with a quieter interface.</h2>
              <p className="text-secondary mb-0">
                Premium storefront UX, reliable commerce flows, and admin tools that stay compatible with your existing Spring Boot backend.
              </p>
            </div>

            <div className="col-lg-8">
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3">
                {footerGroups.map((group, index) => (
                  <div key={group.title} className="col">
                    <div className="accordion accordion-flush footer-accordion" id={`footer-${index}`}>
                      <div className="accordion-item bg-transparent">
                        <h2 className="accordion-header">
                          <button
                            className="accordion-button collapsed px-0 py-2 shadow-none bg-transparent"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#footer-panel-${index}`}
                          >
                            {group.title}
                          </button>
                        </h2>
                        <div id={`footer-panel-${index}`} className="accordion-collapse collapse show show-lg">
                          <div className="accordion-body px-0 pt-2 pb-0">
                            <ul className="list-unstyled small text-secondary mb-0 d-grid gap-2">
                              {group.links.map((link) => (
                                <li key={link}>{link}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="d-flex flex-column flex-lg-row justify-content-between gap-2 border-top mt-4 pt-3 text-secondary small">
            <span>© 2026 Asilo Commerce. Crafted for scale, refined for focus.</span>
            <span>Privacy · Terms · Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
