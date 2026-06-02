import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import LoadingState from "../components/LoadingState";
import SectionHeading from "../components/SectionHeading";
import { deleteProduct, getProducts } from "../services/productService";
import { formatCurrency } from "../utils/format";

export default function ManageProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(null);

  const loadProducts = async () => {
    setLoading(true);

    try {
      const response = await getProducts({ page: 0, size: 100, sortBy: "id", direction: "desc" });
      setProducts(response.content);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    setBusy(id);

    try {
      await deleteProduct(id);
      toast.success("Product deleted");
      await loadProducts();
    } catch {
      toast.error("Delete failed.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <section className="container-xxl px-3 px-lg-4 py-5">
      <SectionHeading
        eyebrow="Admin catalog"
        title="Manage products"
        subtitle="A scalable product list for editing inventory without changing backend CRUD endpoints."
        action={
          <Link className="btn btn-dark rounded-pill px-4" to="/admin/add-product">
            Add product
          </Link>
        }
      />

      {loading && <LoadingState label="Loading products…" />}

      {!loading && (
        <div className="premium-shell rounded-5 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th className="border-0 px-4 py-3">Product</th>
                  <th className="border-0 px-4 py-3">Category</th>
                  <th className="border-0 px-4 py-3">Price</th>
                  <th className="border-0 px-4 py-3">Stock</th>
                  <th className="border-0 px-4 py-3 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="px-4 py-3">
                      <div className="fw-semibold">{product.name}</div>
                      <div className="small text-secondary text-truncate" style={{ maxWidth: "320px" }}>
                        {product.description}
                      </div>
                    </td>
                    <td className="px-4 py-3">{product.category}</td>
                    <td className="px-4 py-3">{formatCurrency(product.price)}</td>
                    <td className="px-4 py-3">{product.quantity}</td>
                    <td className="px-4 py-3 text-end">
                      <div className="d-inline-flex gap-2">
                        <button className="btn btn-light rounded-pill shadow-sm border-0" type="button" onClick={() => navigate(`/admin/edit/${product.id}`)}>
                          Edit
                        </button>
                        <button className="btn btn-dark rounded-pill" type="button" onClick={() => handleDelete(product.id)} disabled={busy === product.id}>
                          {busy === product.id ? "Deleting…" : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
