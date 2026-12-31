import { createContext, useContext, useEffect, useMemo, useState } from "react";
const STORAGE_KEY = "atelier_verre_cart_v1";
const CartContext = createContext(null);
function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);
  const [finishTier, setFinishTier] = useState("Signature");
  const [lastAddedId, setLastAddedId] = useState(null);
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
    }
  }, [items]);
  const addItem = (incoming) => {
    setItems((prev) => {
      if (incoming.kind === "package") {
        const withoutPkg = prev.filter((i) => i.kind !== "package");
        return [{ ...incoming, quantity: 1 }, ...withoutPkg];
      }
      const existing = prev.find((i) => i.id === incoming.id);
      if (existing) {
        return prev.map(
          (i) => i.id === incoming.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
    setLastAddedId(incoming.id);
    window.setTimeout(() => setLastAddedId(null), 900);
  };
  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };
  const updateQty = (id, delta) => {
    setItems(
      (prev) => prev.map((i) => i.id === id ? { ...i, quantity: i.quantity + delta } : i).filter((i) => i.quantity > 0)
    );
  };
  const clearCart = () => setItems([]);
  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );
  const totalEstimate = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );
  return <CartContext.Provider
    value={{
      items,
      isOpen,
      finishTier,
      setFinishTier,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      removeItem,
      updateQty,
      clearCart,
      totalCount,
      totalEstimate,
      lastAddedId
    }}
  >
      {children}
    </CartContext.Provider>;
}
function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
export {
  CartProvider,
  useCart
};
