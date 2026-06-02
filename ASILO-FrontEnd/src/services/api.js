import axios from "axios";

const TOKEN_KEY = "token";
export const AUTH_EXPIRED_EVENT = "asilo:auth-expired";

const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ✅ FIXED 401 HANDLING (SAFE VERSION)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const requestUrl = error?.config?.url || "";

    if (status === 401) {
      const token = localStorage.getItem(TOKEN_KEY);

      const isPublicApi =
        requestUrl.includes("/products") ||
        requestUrl.includes("/categories") ||
        requestUrl.includes("/users");

      // 🔥 ONLY logout if:
      // 1. Token exists
      // 2. API is NOT public
      if (token && !isPublicApi) {
        console.warn("Session expired → logging out");

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("user");

        window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
      } else {
        console.warn("Ignored 401 for public API:", requestUrl);
      }
    }

    return Promise.reject(error);
  }
);

// ✅ unwrap
export const unwrapData = (response) => {
  return response?.data?.data ?? response?.data ?? response;
};

// ✅ error helper
export const getApiErrorMessage = (
  error,
  fallback = "Something went wrong."
) => {
  return (
    error?.response?.data?.message ||
    error?.message ||
    fallback
  );
};

export default api;