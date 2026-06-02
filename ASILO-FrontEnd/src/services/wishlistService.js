import api, { unwrapData } from "./api";

export const getWishlist = async () => {
  const response = await api.get("/wishlist");
  const data = unwrapData(response.data);
  return Array.isArray(data) ? data : [];
};

export const addToWishlist = async (productId) => {
  const response = await api.post(`/wishlist/${productId}`);
  return unwrapData(response.data);
};

export const removeFromWishlist = async (productId) => {
  const response = await api.delete(`/wishlist/${productId}`);
  return unwrapData(response.data);
};
