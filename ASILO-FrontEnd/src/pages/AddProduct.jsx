import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import SectionHeading from "../components/SectionHeading";
import ProductForm from "../components/ProductForm";
import { createProduct } from "../services/productService";

export default function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    categoryId: "",
    image: null,
  });

  const [loading, setLoading] = useState(false);

  /* ============================= */
  /* VALIDATION */
  /* ============================= */
  const validate = () => {
    if (!formData.name) return "Name required";
    if (!formData.price || formData.price <= 0) return "Invalid price";
    if (!formData.quantity || formData.quantity < 0) return "Invalid quantity";
    if (!formData.categoryId) return "Select category";
    return null;
  };

  /* ============================= */
  /* SUBMIT */
  /* ============================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validate();
    if (error) return toast.error(error);

    setLoading(true);

    try {
      await createProduct({
        ...formData,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
      });

      toast.success("Product created");
      navigate("/admin/products");
    } catch {
      toast.error("Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container-xxl py-5">
      <SectionHeading
        eyebrow="Admin"
        title="Add Product"
        subtitle="Create inventory"
      />

      <ProductForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        loading={loading}
        submitLabel="Create Product"
      />
    </section>
  );
}