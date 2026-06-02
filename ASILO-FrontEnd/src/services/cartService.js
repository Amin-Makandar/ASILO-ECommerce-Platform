import api, { unwrapData } from "./api";

export const getCart = async () => {
  const response = await api.get("/cart");
  const data = unwrapData(response.data);

  return {
    items: Array.isArray(data?.items) ? data.items : [],
    totalAmount: data?.totalAmount || 0,
  };
};

export const addToCart = async (productId, quantity = 1) => {
  const response = await api.post("/cart", { productId, quantity });
  return unwrapData(response.data);
};

export const removeFromCart = async (itemId) => {
  const response = await api.delete(`/cart/${itemId}`);
  return unwrapData(response.data);
};

export const updateQuantity = async (itemId, quantity) => {
  const response = await api.put(`/cart/${itemId}`, null, {
    params: { quantity },
  });
  return unwrapData(response.data);
};

export const reorder = async (orderId) => {
  const res = await api.post(`/cart/reorder/${orderId}`);
  return unwrapData(res.data);
};
