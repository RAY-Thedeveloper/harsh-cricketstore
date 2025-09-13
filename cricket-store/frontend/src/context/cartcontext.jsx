import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("cart") || "[]"); }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const add = (product, qty = 1) => {
    setItems((prev) => {
      const i = prev.findIndex(p => p._id === product._id);
      if (i > -1) {
        const copy = [...prev];
        copy[i].quantity += qty;
        return copy;
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };

  const remove = (id) => setItems((prev) => prev.filter(p => p._id !== id));
  const updateQty = (id, qty) => setItems((prev) => prev.map(p => p._id === id ? { ...p, quantity: qty } : p));
  const clear = () => setItems([]);

  const total = items.reduce((s, p) => s + p.price * p.quantity, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, updateQty, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}
export default CartProvider;