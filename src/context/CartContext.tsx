"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: string;
  dietaryTags: string;
  isFeatured: boolean;
  isPopular: boolean;
  isAvailable: boolean;
  prepTime: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  deliveryMethod: "DELIVERY" | "PICKUP";
  setDeliveryMethod: (method: "DELIVERY" | "PICKUP") => void;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [deliveryMethod, setDeliveryMethod] = useState<"DELIVERY" | "PICKUP">("DELIVERY");

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("eatmore_cart");
    const savedMethod = localStorage.getItem("eatmore_delivery_method");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
    if (savedMethod === "DELIVERY" || savedMethod === "PICKUP") {
      setDeliveryMethod(savedMethod);
    }
  }, []);

  // Save cart to localStorage on change
  useEffect(() => {
    localStorage.setItem("eatmore_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("eatmore_delivery_method", deliveryMethod);
  }, [deliveryMethod]);

  const addToCart = (item: MenuItem, quantity: number = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((ci) =>
          ci.menuItem.id === item.id
            ? { ...ci, quantity: ci.quantity + quantity }
            : ci
        );
      }
      return [...prevCart, { menuItem: item, quantity }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.menuItem.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((ci) =>
        ci.menuItem.id === itemId ? { ...ci, quantity } : ci
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Computations
  const subtotal = cart.reduce((acc, ci) => acc + ci.menuItem.price * ci.quantity, 0);
  const tax = subtotal * 0.075; // 7.5% VAT (standard in Nigeria/Tastia reference)
  const deliveryFee = deliveryMethod === "DELIVERY" && subtotal > 0 ? 5.99 : 0;
  const total = subtotal + tax + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        deliveryMethod,
        setDeliveryMethod,
        subtotal,
        tax,
        deliveryFee,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
