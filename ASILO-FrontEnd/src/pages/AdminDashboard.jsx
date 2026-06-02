import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import LoadingState from "../components/LoadingState";
import SectionHeading from "../components/SectionHeading";
import { getAllOrders } from "../services/orderService";
import { getProducts } from "../services/productService";
import { formatCurrency } from "../utils/format";

import "../styles/adminDashboard.css";

const MotionDiv = m.div;

/* 🎨 STATUS COLORS */
const statusColors = {
  PENDING: "#fbbc05",
  PROCESSING: "#17a2b8",
  PACKED: "#111111",
  SHIPPED: "#007bff",
  DELIVERED: "#34a853",
  CANCELLED: "#ea4335",
};

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [timeframe, setTimeframe] = useState("all");

  // ✅ NEW (interactive filter)
  const [activeStatus, setActiveStatus] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [ordersData, productsPage] = await Promise.all([
        getAllOrders(),
        getProducts({ page: 0, size: 1000 }),
      ]);

      setOrders(ordersData || []);
      setProducts(productsPage?.content || []);
    } finally {
      setLoading(false);
    }
  };

  /* ================= FILTER ================= */
  const filteredOrders = useMemo(() => {
    if (timeframe === "all") return orders;

    const days = timeframe === "7d" ? 7 : 30;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    return orders.filter((o) => new Date(o.createdAt) >= cutoff);
  }, [orders, timeframe]);

  /* ================= STATUS FILTER ================= */
  const displayOrders = useMemo(() => {
    if (!activeStatus) return filteredOrders;
    return filteredOrders.filter((o) => o.status === activeStatus);
  }, [filteredOrders, activeStatus]);

  /* ================= METRICS ================= */
  const metrics = useMemo(() => {
    const totalRevenue = displayOrders.reduce(
      (sum, o) => sum + Number(o.total || 0),
      0
    );

    return {
      totalOrders: displayOrders.length,
      totalRevenue,
      totalProducts: products.length,
    };
  }, [displayOrders, products]);

  /* ================= CHART DATA ================= */
  const revenueTrend = useMemo(() => {
    return displayOrders.slice(-10).map((o) => ({
      date: new Date(o.createdAt).toLocaleDateString(),
      revenue: Number(o.total || 0),
    }));
  }, [displayOrders]);

  const statusData = useMemo(() => {
    const map = {};
    filteredOrders.forEach((o) => {
      map[o.status] = (map[o.status] || 0) + 1;
    });

    return Object.entries(map).map(([name, value]) => ({
      name,
      value,
    }));
  }, [filteredOrders]);

  const recentOrders = displayOrders.slice(0, 5);
  const recentProducts = products.slice(0, 5);

  /* ================= TOOLTIP ================= */
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const total = statusData.reduce((s, d) => s + d.value, 0);
      const value = payload[0].value;
      const percent = ((value / total) * 100).toFixed(1);

      return (
        <div className="chart-tooltip">
          <strong>{payload[0].name}</strong>
          <div>{value} orders</div>
          <div>{percent}%</div>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <section className="container py-5">
        <LoadingState label="Loading analytics..." />
      </section>
    );
  }

  return (
    <section className="container-xxl admin-dashboard py-5">

      {/* ================= HEADER ================= */}
      <div className="admin-header-glass mb-5 d-flex justify-content-between align-items-center flex-wrap gap-3">
        <SectionHeading
          eyebrow="Admin"
          title="Operational Intelligence"
          subtitle="Analytics + Control Center"
        />

        <div className="d-flex gap-3">
          <select
            className="form-select premium-select"
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
          >
            <option value="all">All</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>

          <button className="btn premium-btn" onClick={loadData}>
            Refresh
          </button>
        </div>
      </div>

      {/* ================= KPI ================= */}
      <div className="row g-4 mb-5">
        {[
          { label: "Orders", value: metrics.totalOrders, icon: "bi-receipt" },
          { label: "Revenue", value: formatCurrency(metrics.totalRevenue), icon: "bi-currency-rupee" },
          { label: "Products", value: metrics.totalProducts, icon: "bi-box" },
        ].map((item, i) => (
          <div key={i} className="col-md-4">
            <MotionDiv
              className="premium-kpi-card d-flex align-items-center gap-3"
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <div className="kpi-icon">
                <i className={`bi ${item.icon}`} />
              </div>

              <div>
                <div className="kpi-label">{item.label}</div>
                <div className="kpi-value">{item.value}</div>
              </div>
            </MotionDiv>
          </div>
        ))}
      </div>

      {/* ================= CONTROL CENTER ================= */}
      <div className="premium-shell p-4 mb-5">
        <h5 className="mb-4">Control Center</h5>

        <div className="row g-4">
          {[
            { to: "/admin/add-product", icon: "bi-plus-circle", label: "Add Product" },
            { to: "/admin/products", icon: "bi-box", label: "Manage Products" },
            { to: "/admin/categories", icon: "bi-tags", label: "Categories" },
            { to: "/admin/orders", icon: "bi-receipt", label: "Orders" },
          ].map((item, i) => (
            <div key={i} className="col-md-3">
              <Link to={item.to} className="admin-action-card-glass">
                <i className={`bi ${item.icon}`} />
                <span>{item.label}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* ================= CHARTS ================= */}
      <div className="row g-4 mb-5">

        {/* REVENUE */}
        <div className="col-lg-7">
          <div className="premium-shell p-4 chart-card">
            <h6 className="mb-3">Revenue Trend</h6>

            <ResponsiveContainer height={260}>
              <LineChart data={revenueTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="date" hide />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#111"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* STATUS */}
        <div className="col-lg-5">
          <div className="premium-shell p-4 chart-card text-center">
            <h6 className="mb-3">Order Status</h6>

            <ResponsiveContainer height={220}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  innerRadius={50}
                  outerRadius={80}
                  onClick={(data) =>
                    setActiveStatus((prev) =>
                      prev === data.name ? null : data.name
                    )
                  }
                >
                  {statusData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={statusColors[entry.name] || "#999"}
                      opacity={
                        activeStatus && activeStatus !== entry.name ? 0.3 : 1
                      }
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* LEGEND */}
            <div className="mt-3 text-start">
              {statusData.map((s) => (
                <div
                  key={s.name}
                  className="d-flex align-items-center gap-2 mb-1 legend-item"
                  onClick={() =>
                    setActiveStatus((prev) =>
                      prev === s.name ? null : s.name
                    )
                  }
                  style={{
                    cursor: "pointer",
                    opacity:
                      activeStatus && activeStatus !== s.name ? 0.4 : 1,
                  }}
                >
                  <span
                    className="legend-dot"
                    style={{
                      background: statusColors[s.name] || "#999",
                    }}
                  />
                  <span className="small">
                    {s.name} ({s.value})
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* ================= OPERATIONS ================= */}
      <div className="row g-4">

        <div className="col-lg-6">
          <div className="premium-shell p-4">
            <h6 className="mb-3">Recent Orders</h6>

            {recentOrders.map((o) => (
              <div key={o.orderId} className="order-row mb-3">
                <div>
                  <div className="fw-semibold">#{o.orderId}</div>
                  <div className="small text-muted">{o.userName}</div>
                </div>

                <div className="text-end">
                  <div>{formatCurrency(o.total)}</div>
                  <span
                    className="status-pill"
                    style={{
                      background: statusColors[o.status] || "#999",
                    }}
                  >
                    {o.status}
                  </span>
                </div>
              </div>
            ))}

            <Link to="/admin/orders" className="admin-link">
              View all →
            </Link>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="premium-shell p-4">
            <h6 className="mb-3">Recent Products</h6>

            {recentProducts.map((p) => (
              <div key={p.id} className="d-flex justify-content-between mb-2">
                <span>{p.name}</span>
                <span>{formatCurrency(p.price)}</span>
              </div>
            ))}

            <Link to="/admin/products" className="admin-link">
              Manage →
            </Link>
          </div>
        </div>

      </div>

    </section>
  );
}