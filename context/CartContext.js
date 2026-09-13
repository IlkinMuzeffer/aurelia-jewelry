'use client';

import { createContext, useContext, useState, useMemo } from 'react';
import { products } from '@/data/products';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({}); // { [productId]: qty }
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const addToCart = (id, qty = 1) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + qty }));
  };

  const changeQty = (id, delta) => {
    setCart((prev) => {
      const next = { ...prev };
      const newQty = Math.max(0, (next[id] || 0) + delta);
      if (newQty === 0) delete next[id];
      else next[id] = newQty;
      return next;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const clearCart = () => setCart({});

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => ({
        ...products.find((p) => p.id === Number(id)),
        qty
      }));
  }, [cart]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    drawerOpen,
    setDrawerOpen,
    quickViewProduct,
    setQuickViewProduct,
    checkoutOpen,
    setCheckoutOpen
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
