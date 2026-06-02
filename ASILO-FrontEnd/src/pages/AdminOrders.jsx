import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { m } from "framer-motion";

import SectionHeading from "../components/SectionHeading";
import LoadingState from "../components/LoadingState";

import {
  updateOrderStatus,
  getAllOrders,
  cancelOrderAdmin, // ✅ NEW
} from "../services/orderService";

import { formatCurrency } from "../utils/format";

const MotionDiv = m.div;

const statusColors = {
  PENDING: "#ffc107",
  PACKED: "#17a2b8",
  SHIPPED: "#007bff",
  DELIVERED: "#28a745",
  CANCELLED: "#dc3545", // ✅ NEW
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getAllOrders();
      setOrders(data);
    } catch {
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  /* ================= STATUS UPDATE ================= */
  const handleStatus = async (id, status) => {
    setActionId(id);
    try {
      await updateOrderStatus(id, status);
      toast.success("Status updated");
      load();
    } catch {
      toast.error("Update failed");
    } finally {
      setActionId(null);
    }
  };

  /* ================= CANCEL ORDER ================= */
  const handleCancel = async (id) => {
    setActionId(id);
    try {
      await cancelOrderAdmin(id);
      toast.success("Order cancelled");
      load();
    } catch {
      toast.error("Cancel failed");
    } finally {
      setActionId(null);
    }
  };

  /* ================= RULE ================= */
  const canCancel = (status) => {
    return !["DELIVERED", "CANCELLED"].includes(status);
  };

  return (
    <section className="container-xxl py-5">

      <SectionHeading
        eyebrow="Admin"
        title="Order Management"
        subtitle="Track, analyze and control all orders"
      />

      {loading && <LoadingState label="Loading orders..." />}

      {!loading && (
        <div className="row g-4">
          {orders.map((o) => (
            <div key={o.orderId} className="col-12">
              <MotionDiv
                className="premium-shell p-4 rounded-5"
                whileHover={{ y: -5 }}
              >
                {/* HEADER */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h6>Order #{o.orderId}</h6>
                    <div className="small text-muted">
                      {o.userName} ({o.userEmail})
                    </div>
                  </div>

                  <div className="text-end">
                    <div className="fw-semibold">
                      {formatCurrency(o.total)}
                    </div>

                    <span
                      className="badge mt-1"
                      style={{
                        background: statusColors[o.status] || "#999",
                        color: "#fff",
                      }}
                    >
                      {o.status}
                    </span>
                  </div>
                </div>

                {/* ITEMS */}
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {o.items.map((item) => (
                    <span
                      key={item.productId}
                      className="badge bg-light text-dark"
                    >
                      {item.productName} × {item.quantity}
                    </span>
                  ))}
                </div>

                {/* ACTIONS */}
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">

                  {/* STATUS DROPDOWN */}
                  <select
                    className="form-select w-auto"
                    value={o.status}
                    onChange={(e) =>
                      handleStatus(o.orderId, e.target.value)
                    }
                    disabled={
                      o.status === "DELIVERED" ||
                      o.status === "CANCELLED"
                    }
                  >
                    <option>PENDING</option>
                    <option>PACKED</option>
                    <option>SHIPPED</option>
                    <option>DELIVERED</option>
                  </select>

                  {/* CANCEL BUTTON */}
                  {canCancel(o.status) && (
                    <button
                      className="btn btn-danger rounded-pill px-3"
                      onClick={() => handleCancel(o.orderId)}
                      disabled={actionId === o.orderId}
                    >
                      {actionId === o.orderId
                        ? "Processing..."
                        : "Cancel Order"}
                    </button>
                  )}

                </div>
              </MotionDiv>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}