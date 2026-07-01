import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import type { Course } from "../data/courses";
import { useLocalResource } from "../hooks/useLocalResource";

type CartContextValue = {
  cart: Course[];
  addToCart: (course: Course) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useLocalResource<Course[]>("cart", []);

  function addToCart(course: Course) {
    const exists = cart.some((item) => item.id === course.id);
    if (!exists) setCart([...cart, course]);
  }

  function removeFromCart(id: number) {
    setCart(cart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  
  // La validación debe estar DENTRO de la función
  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }
  
  return context;
}