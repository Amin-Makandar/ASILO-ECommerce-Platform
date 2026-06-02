import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import LoadingState from "../components/LoadingState";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import { getCategories } from "../services/categoryService";
import { getProductsByCategory } from "../services/productService";
import { slugify } from "../utils/format";

export default function CategoryPage() {
  const { name } = useParams();
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");

      try {
        const categoryList = await getCategories();
        const matched = categoryList.find((item) => slugify(item.name) === name);

        if (!matched) {
          setCategory(null);
          setProducts([]);
          return;
        }

        setCategory(matched);
        const response = await getProductsByCategory(matched.id);
        setProducts(response.content);
      } catch {
        setError("Unable to load this category from the backend.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [name]);

  const title = useMemo(() => category?.name || "Category", [category]);

  return (
    <section className="container-xxl px-3 px-lg-4 py-5">
      <SectionHeading
        eyebrow="Category"
        title={title}
        subtitle="This listing is driven by the backend category endpoint without changing response shapes."
      />

      {loading && <LoadingState label="Loading category products…" />}
      {!loading && error && <ErrorState message={error} />}
      {!loading && !error && products.length === 0 && (
        <EmptyState title="No products in this category" description="The category exists, but there are no items to display right now." />
      )}
      {!loading && !error && products.length > 0 && (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-sm-6 col-lg-4 col-xl-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
