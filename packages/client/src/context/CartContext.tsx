'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';

// Define the shape of a suit and a cart item
interface Suit {
  suit_id: number;
  name: string;
  price_sale: string;
  // other suit properties...
}

interface CartItem extends Suit {
  quantity: number;
}

// Define the shape of the context
interface CartContextType {
  cartItems: CartItem[];
  addToCart: (suit: Suit) => void;
  removeFromCart: (suitId: number) => void;
  clearCart: () => void;
  cartTotal: number;
}

// Create the context
const CartContext = createContext<CartContextType | undefined>(undefined);

// Create the provider component
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (suit: Suit) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.suit_id === suit.suit_id);
      if (existingItem) {
        // If item exists, increase quantity
        return prevItems.map((item) =>
          item.suit_id === suit.suit_id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // If item doesn't exist, add it to the cart
        return [...prevItems, { ...suit, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (suitId: number) => {
    setCartItems((prevItems) => {
      return prevItems.filter((item) => item.suit_id !== suitId);
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce(
    (total, item) => total + parseFloat(item.price_sale) * item.quantity,
    0
  );

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};

// Create a custom hook to use the cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
