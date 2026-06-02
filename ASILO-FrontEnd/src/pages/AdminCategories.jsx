import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import SectionHeading from "../components/SectionHeading";
import LoadingState from "../components/LoadingState";
import EmptyState from "../components/EmptyState";

import {
  getCategories,
  createCategory,
} from "../services/categoryService";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getCategories();
      setCategories(data);
    } catch {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!newCategory.trim()) return;

    try {
      await createCategory(newCategory);
      toast.success("Category created");
      setNewCategory("");
      load();
    } catch {
      toast.error("Failed to create category");
    }
  };

  return (
    <section className="container-xxl py-5">

      <SectionHeading
        eyebrow="Admin"
        title="Category Management"
        subtitle="Organize products with structured categories"
      />

      {/* CREATE */}
      <div className="premium-shell p-4 mb-4">
        <h6 className="mb-3">Add Category</h6>

        <div className="d-flex gap-2">
          <input
            className="form-control"
            placeholder="New category name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button className="btn btn-dark" onClick={handleCreate}>
            Add
          </button>
        </div>
      </div>

      {/* ANALYTICS */}
      <div className="premium-shell p-4 mb-4">
        <h6>Total Categories</h6>
        <h2>{categories.length}</h2>
      </div>

      {/* LIST */}
      {loading && <LoadingState label="Loading categories..." />}

      {!loading && categories.length === 0 && (
        <EmptyState message="No categories found" />
      )}

      {!loading && categories.length > 0 && (
        <div className="row g-3">
          {categories.map((c) => (
            <div key={c.id} className="col-md-3">
              <div className="premium-shell p-3 text-center">
                <h6>{c.name}</h6>
                <small className="text-muted">ID: {c.id}</small>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}