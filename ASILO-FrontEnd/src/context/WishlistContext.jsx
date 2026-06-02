/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
} from "../services/wishlistService";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isAuthenticated } = useAuth();

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 NORMALIZE FUNCTION (CORE FIX)
  const normalizeItem = (item) => ({
      id: item.productId,   // 🔥 MUST EXIST
      name: item.name,
      imageUrl: item.imageUrl,
      price: item.price,
      category: item.category,
      description: item.description ?? "",
    });

  const refreshWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist([]);
      return;
    }

    setLoading(true);

    try {
      const data = await getWishlist();

      // 🔥 NORMALIZE HERE (GLOBAL FIX)
      const normalized = (data || []).map(normalizeItem);

      setWishlist(normalized);
    } catch (error) {
      console.error("Wishlist fetch error:", error);
      setWishlist([]);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const isInWishlist = useCallback(
    (productId) => wishlist.some((item) => item.id === productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    async (product) => {
      const productId = product?.id ?? product?.productId;

      if (!productId) return;

      try {
        if (isInWishlist(productId)) {
          await removeFromWishlist(productId);
        } else {
          await addToWishlist(productId);
        }

        // 🔥 REFRESH AFTER ACTION
        await refreshWishlist();
      } catch (error) {
        console.error("Wishlist toggle error:", error);
      }
    },
    [isInWishlist, refreshWishlist]
  );

  const value = useMemo(
    () => ({
      wishlist,
      loading,
      count: wishlist.length,
      refreshWishlist,
      isInWishlist,
      toggleWishlist,
    }),
    [wishlist, loading, refreshWishlist, isInWishlist, toggleWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);