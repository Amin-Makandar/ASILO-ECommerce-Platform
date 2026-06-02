import api, { unwrapData } from "./api";

export const placeOrder = async () => {
  const res = await api.post("/orders");
  return res.data; // 🔥 MUST return orderId
  console.log("ORDER ID:", orderId);
};

export const getOrders = async () => {
  const response = await api.get("/orders");
  const data = unwrapData(response.data);
  return Array.isArray(data) ? data : [];
};

export const getOrderById = async (id) => {
  const response = await api.get(`/orders/${id}`);
  return unwrapData(response.data);
};

export const getAnalytics = async () => {
  try {
    const response = await api.get("/admin/analytics");
    return unwrapData(response.data);
  } catch (error) {
    if (error?.response?.status === 404) {
      return null;
    }

    throw error;
  }
};

export const getAllOrders = async () => {
  const res = await api.get("/orders/admin");
  return unwrapData(res);
};

export const updateOrderStatus = async (id, status) => {
  const res = await api.put(`/orders/${id}/status`, null, {
    params: { value: status },
  });
  return unwrapData(res);
};

export const cancelOrder = async (id) => {
  return api.put(`/orders/${id}/cancel`);
};


export const cancelOrderAdmin = async (id) => {
  return api.put(`/orders/admin/${id}/cancel`);
};

export const payOrder = async (id) => {
  const res = await api.put(`/orders/${id}/pay`);
  return res.data;
};

