import api, { unwrapData } from "./api";

/* ================= NORMALIZE ================= */
const normalizePage = (response) => {
  const data = unwrapData(response);

  if (data?.content) {
    return {
      content: data.content,
      totalPages: data.totalPages || 1,
      totalElements: data.totalElements || data.content.length,
    };
  }

  if (Array.isArray(data)) {
    return {
      content: data,
      totalPages: 1,
      totalElements: data.length,
    };
  }

  return {
    content: [],
    totalPages: 1,
    totalElements: 0,
  };
};

/* ================= PRODUCTS ================= */
export const getProducts = async (params = {}) => {
  const response = await api.get("/products", { params });
  return normalizePage(response);
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return unwrapData(response);
};

export const getProductsByCategory = async (categoryId) => {
  const response = await api.get(`/products/category/${categoryId}`);
  return normalizePage(response);
};

/* ================= SEARCH ================= */
export const searchProducts = async (name) => {
  try {
    const response = await api.get("/products/search", {
      params: { name },
    });

    return normalizePage(response);
  } catch (error) {
    if (error?.response?.status === 404) {
      return {
        content: [],
        totalPages: 1,
        totalElements: 0,
      };
    }
    throw error;
  }
};

/* ================= RECOMMENDED ================= */
export const getRecommendedProducts = async () => {
  try {
    const response = await api.get("/products/recommended");
    return normalizePage(response).content;
  } catch {
    return [];
  }
};

/* ================= CREATE PRODUCT ================= */
export const createProduct = async (payload) => {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("price", payload.price);
  formData.append("quantity", payload.quantity);
  formData.append("categoryId", payload.categoryId);

  // 🔥 PRIORITY: FILE
  if (payload.image) {
    formData.append("image", payload.image);
  }

  // 🔥 FALLBACK: IMAGE URL
  if (payload.imageUrl && !payload.image) {
    formData.append("imageUrl", payload.imageUrl);
  }

  const response = await api.post("/products", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return unwrapData(response);
};

/* ================= UPDATE PRODUCT ================= */
export const updateProduct = async (id, payload) => {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("price", payload.price);
  formData.append("quantity", payload.quantity);
  formData.append("categoryId", payload.categoryId);

  // 🔥 PRIORITY: FILE
  if (payload.image) {
    formData.append("image", payload.image);
  }

  // 🔥 FALLBACK: IMAGE URL
  if (payload.imageUrl && !payload.image) {
    formData.append("imageUrl", payload.imageUrl);
  }

  const response = await api.put(`/products/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return unwrapData(response);
};

/* ================= DELETE PRODUCT ================= */
export const deleteProduct = async (id) => {
  try {
    const response = await api.delete(`/products/${id}`);

    // 🔥 handle both response styles
    const data = unwrapData(response);

    return data || true; // fallback success
  } catch (error) {
    console.error("Delete failed:", error);
    throw error;
  }
};