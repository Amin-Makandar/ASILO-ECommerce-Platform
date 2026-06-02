import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { m } from "framer-motion";

import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import HeroSection from "../components/HeroSection";
import PaginationControls from "../components/PaginationControls";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import SkeletonCard from "../components/SkeletonCard";
import RecommendationSection from "../components/RecommendationSection"; // ✅ NEW

import { getCategories } from "../services/categoryService";
import { getProducts, getRecommendedProducts } from "../services/productService";

import "../styles/home.css";
import "../styles/pagination.css";

const MotionDiv = m.div;

const sortOptions = [
  { value: "id-desc", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A to Z" },
];

export default function Home() {
  const [searchParams] = useSearchParams();
  const urlSearch = searchParams.get("search") || "";

  const [productsPage, setProductsPage] = useState({
    content: [],
    totalPages: 1,
    totalElements: 0,
  });

  const [categories, setCategories] = useState([]);
  const [recommended, setRecommended] = useState([]);

  const [page, setPage] = useState(0);
  const [sort, setSort] = useState("id-desc");

  const [selectedCategory, setSelectedCategory] = useState("");
  const [localQuery, setLocalQuery] = useState(urlSearch);
  const [debouncedQuery, setDebouncedQuery] = useState(urlSearch);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ============================= */
  /* DEBOUNCE SEARCH */
  /* ============================= */
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(localQuery);
      setPage(0);
    }, 400);

    return () => clearTimeout(timer);
  }, [localQuery]);

  /* ============================= */
  /* RESET PAGE ON FILTER CHANGE */
  /* ============================= */
  useEffect(() => {
    setPage(0);
  }, [selectedCategory, sort]);

  /* ============================= */
  /* FETCH DATA */
  /* ============================= */
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const [sortBy, direction] = sort.split("-");

        const [pageRes, categoryRes, recommendedRes] =
          await Promise.allSettled([
            getProducts({
              page,
              size: 12,
              sortBy,
              direction,
              category: selectedCategory || undefined,
              search: debouncedQuery || undefined,
            }),
            getCategories(),
            getRecommendedProducts(),
          ]);

        if (!mounted) return;

        setProductsPage(
          pageRes.status === "fulfilled"
            ? pageRes.value
            : { content: [], totalPages: 1, totalElements: 0 }
        );

        setCategories(
          categoryRes.status === "fulfilled" ? categoryRes.value : []
        );

        setRecommended(
          recommendedRes.status === "fulfilled"
            ? recommendedRes.value
            : []
        );

      } catch {
        if (mounted) setError("Failed to load products");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [page, sort, selectedCategory, debouncedQuery]);

  /* ============================= */
  /* RENDER */
  /* ============================= */
  return (
    <>
      <HeroSection />

      <section className="container-fluid px-4 px-lg-5 mt-5 home-section">
        <div className="home-container">

          <SectionHeading
            eyebrow="Storefront"
            title="Explore our collection"
            subtitle="Discover products through a seamless and premium experience."
          />

          <div className="row g-4 mt-3">

            {/* FILTER */}
            <div className="col-xl-3">
              <div className="p-4 filter-panel">

                <input
                  className="form-control mb-3"
                  placeholder="Search products..."
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                />

                <select
                  className="form-select mb-3"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>

                <div className="d-flex flex-wrap gap-2">
                  <button
                    className={`category-chip ${!selectedCategory ? "active" : ""}`}
                    onClick={() => setSelectedCategory("")}
                  >
                    All
                  </button>

                  {categories.map((c) => (
                    <button
                      key={c.id}
                      className={`category-chip ${
                        selectedCategory === c.id ? "active" : ""
                      }`}
                      onClick={() => setSelectedCategory(c.id)}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>

              </div>
            </div>

            {/* PRODUCTS */}
            <div className="col-xl-9">

              {loading && (
                <div className="row g-4">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="col-12 col-sm-6 col-md-4 col-lg-3">
                      <SkeletonCard />
                    </div>
                  ))}
                </div>
              )}

              {error && <ErrorState message={error} />}

              {!loading && !error && (
                <>
                  <div className="mb-3 products-meta">
                    Showing {productsPage.content.length} of{" "}
                    {productsPage.totalElements}
                  </div>

                  {productsPage.content.length === 0 ? (
                    <EmptyState message="No products found" />
                  ) : (
                    <MotionDiv
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="row g-4 product-grid">
                        {productsPage.content.map((product) => (
                          <div
                            key={product.id}
                            className="col-12 col-sm-6 col-md-4 col-lg-3"
                          >
                            <ProductCard product={product} />
                          </div>
                        ))}
                      </div>
                    </MotionDiv>
                  )}

                  {/* PAGINATION */}
                  <div className="pagination-wrapper">
                    <PaginationControls
                      page={page}
                      totalPages={productsPage.totalPages}
                      onPageChange={(p) => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        setPage(p);
                      }}
                    />
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* 🔥 RECOMMENDATION (SEPARATE SECTION ABOVE FOOTER) */}
      <RecommendationSection products={recommended} />
    </>
  );
}