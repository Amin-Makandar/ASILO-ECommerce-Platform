import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import LoadingState from "../components/LoadingState";
import SectionHeading from "../components/SectionHeading";
import ProductForm from "../components/ProductForm";

import { getProductById, updateProduct } from "../services/productService";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getProductById(id)
      .then((product) =>
        setFormData({
          name: product.name || "",
          description: product.description || "",
          price: product.price ?? "",
          quantity: product.quantity ?? "",
          categoryId: product.categoryId || "",
          imageUrl: product.imageUrl || "",
          image: null,
        })
      )
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);

    try {
      await updateProduct(id, {
        ...formData,
        price: Number(formData.price),
        quantity: Number(formData.quantity),
      });

      toast.success("Product updated");
      navigate("/admin/products");
    } catch {
      toast.error("Unable to update product.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="container-xxl py-5">
      <SectionHeading
        eyebrow="Admin"
        title="Edit Product"
        subtitle="Update inventory"
      />

      {loading && <LoadingState label="Loading..." />}

      {!loading && formData && (
        <ProductForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          loading={saving}
          submitLabel="Save Changes"
        />
      )}
    </section>
  );
}