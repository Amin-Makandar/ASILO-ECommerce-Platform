/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { jwtDecode } from "jwt-decode";

import { loginUser, registerUser } from "../services/authService";
import { AUTH_EXPIRED_EVENT } from "../services/api";

const AuthContext = createContext(null);

const parseToken = (token) => {
  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ NEW

  // 🔥 INIT AUTH STATE PROPERLY
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);
    setLoading(false); // ✅ DONE LOADING
  }, []);

  const user = useMemo(() => parseToken(token), [token]);

  useEffect(() => {
    const handleAuthExpired = () => {
      setToken(null);
    };

    window.addEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired);

    return () => {
      window.removeEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired);
    };
  }, []);

  const login = async (payload) => {
    const jwt = await loginUser(payload);

    localStorage.setItem("token", jwt);

    const decoded = parseToken(jwt);
    const role = decoded?.role || "USER";

    localStorage.setItem("role", role);
    localStorage.setItem("user", JSON.stringify(decoded || {}));

    setToken(jwt);

    return decoded;
  };

  const signup = async (payload) => registerUser(payload);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    setToken(null);
  };

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token),
      isAdmin: user?.role === "ADMIN",
      loading, // ✅ NEW
      login,
      signup,
      logout,
    }),
    [token, user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);