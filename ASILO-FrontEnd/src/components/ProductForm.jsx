import { useState, useEffect } from "react";
import { getCategories, createCategory } from "../services/categoryService";
import { toast } from "react-toastify";

export default function ProductForm({
  formData,
  setFormData,
  onSubmit,
  loading,
  submitLabel,
}) {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch {
      toast.error("Failed to load categories");
    }
  };

  const handleCreateCategory = async () => {
    if (!newCategory.trim()) return;

    try {
      const res = await createCategory(newCategory);
      toast.success("Category created");

      setNewCategory("");
      loadCategories();

      setFormData((prev) => ({
        ...prev,
        categoryId: res.id,
      }));
    } catch {
      toast.error("Failed to create category");
    }
  };

  const updateField = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  return (
    <form className="premium-shell p-5 rounded-5" onSubmit={onSubmit}>
      <div className="row g-4">

        {/* NAME */}
        <div className="col-md-6">
          <label>Name</label>
          <input
            className="form-control"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            required
          />
        </div>

        {/* CATEGORY */}
        <div className="col-md-6">
          <label>Category</label>

          <select
            className="form-select"
            value={formData.categoryId || ""}
            onChange={(e) => updateField("categoryId", e.target.value)}
            required
          >
            <option value="">Select</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <div className="d-flex gap-2 mt-2">
            <input
              className="form-control"
              placeholder="New category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-dark"
              onClick={handleCreateCategory}
            >
              Add
            </button>
          </div>
        </div>

        {/* PRICE */}
        <div className="col-md-6">
          <label>Price</label>
          <input
            type="number"
            className="form-control"
            value={formData.price}
            onChange={(e) => updateField("price", e.target.value)}
            required
          />
        </div>

        {/* QUANTITY */}
        <div className="col-md-6">
          <label>Quantity</label>
          <input
            type="number"
            className="form-control"
            value={formData.quantity}
            onChange={(e) => updateField("quantity", e.target.value)}
            required
          />
        </div>

        {/* IMAGE */}
        <div className="col-12">
          <label>Upload Image</label>
          {/* IMAGE URL INPUT */}
                <div className="mb-2">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Paste image URL (optional)"
                    value={formData.imageUrl || ""}
                    onChange={(e) => updateField("imageUrl", e.target.value)}
                />
                </div>

                {/* FILE UPLOAD */}
                <input
                type="file"
                className="form-control"
                onChange={(e) => updateField("image", e.target.files[0])}
                />

          {formData.image && (
            <img
              src={URL.createObjectURL(formData.image)}
              style={{ height: 200, marginTop: 10 }}
              alt="preview"
            />
          )}

          {!formData.image && formData.imageUrl && (
            <img
              src={formData.imageUrl}
              style={{ height: 200, marginTop: 10 }}
              alt="existing"
            />
          )}
        </div>

        {/* DESCRIPTION */}
        <div className="col-12">
          <label>Description</label>
          <textarea
            className="form-control"
            rows="4"
            value={formData.description}
            onChange={(e) => updateField("description", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="mt-4">
        <button className="btn btn-dark" disabled={loading}>
          {loading ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}