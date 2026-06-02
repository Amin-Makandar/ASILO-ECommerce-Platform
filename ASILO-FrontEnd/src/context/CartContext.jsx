/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { addToCart, getCart, removeFromCart, updateQuantity } from "../services/cartService";
import { placeOrder } from "../services/orderService";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [], totalAmount: 0 });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [], totalAmount: 0 });
      return;
    }

    setLoading(true);

    try {
      const next = await getCart();
      setCart(next);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addItem = useCallback(async (productId, quantity) => {
    await addToCart(productId, quantity);
    await refreshCart();
  }, [refreshCart]);

  const removeItem = useCallback(async (itemId) => {
    await removeFromCart(itemId);
    await refreshCart();
  }, [refreshCart]);

  const updateItemQuantity = useCallback(async (itemId, quantity) => {
    await updateQuantity(itemId, quantity);
    await refreshCart();
  }, [refreshCart]);

  const checkout = useCallback(async () => {
    const order = await placeOrder();
    await refreshCart();
    return order;
  }, [refreshCart]);

  const value = useMemo(
    () => ({
      cart,
      loading,
      refreshCart,
      addItem,
      removeItem,
      updateItemQuantity,
      checkout,
      itemCount: cart.items.reduce((count, item) => count + Number(item.quantity || 0), 0),
    }),
    [addItem, cart, checkout, loading, refreshCart, removeItem, updateItemQuantity]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
