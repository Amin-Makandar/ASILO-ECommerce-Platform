import { m } from "framer-motion";

export default function PaginationControls({
  page,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index);

  const handlePageChange = (newPage) => {
    if (newPage === page) return;
    if (newPage < 0 || newPage >= totalPages) return;

    // 🔥 Smooth scroll (removes refresh feeling)
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    onPageChange(newPage);
  };

  return (
    <nav aria-label="Pagination" className="mt-4">
      <ul className="pagination justify-content-center gap-2 flex-wrap modern-pagination">

        {/* PREVIOUS */}
        <li className={`page-item ${page === 0 ? "disabled" : ""}`}>
          <button
            className="page-link rounded-pill border-0 shadow-sm"
            type="button"
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 0}
          >
            Previous
          </button>
        </li>

        {/* PAGE NUMBERS */}
        {pages.map((item) => (
          <li className="page-item" key={item}>
            <button
              className={`page-link rounded-pill border-0 shadow-sm ${
                page === item ? "active modern-active" : ""
              }`}
              type="button"
              onClick={() => handlePageChange(item)}
            >
              {item + 1}

              {/* 🔥 Animated indicator */}
              {page === item && (
                <m.span
                  layoutId="active-pill"
                  className="active-pill"
                />
              )}
            </button>
          </li>
        ))}

        {/* NEXT */}
        <li
          className={`page-item ${
            page >= totalPages - 1 ? "disabled" : ""
          }`}
        >
          <button
            className="page-link rounded-pill border-0 shadow-sm"
            type="button"
            onClick={() => handlePageChange(page + 1)}
            disabled={page >= totalPages - 1}
          >
            Next
          </button>
        </li>

      </ul>
    </nav>
  );
}