'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Cart, CartItem, Product } from '@/lib/types';

interface CartContextType {
  cart: Cart;
  addToCart: (product: Product, quantity?: number, selectedSize?: string, selectedMetal?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>({ items: [], total: 0 });

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('owl-stone-cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('owl-stone-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, quantity = 1, selectedSize?: string, selectedMetal?: string) => {
    setCart(prev => {
      const existingItemIndex = prev.items.findIndex(
        item => item.product.id === product.id &&
        item.selectedSize === selectedSize &&
        item.selectedMetal === selectedMetal
      );

      let newItems: CartItem[];
      if (existingItemIndex > -1) {
        newItems = [...prev.items];
        newItems[existingItemIndex].quantity += quantity;
      } else {
        newItems = [...prev.items, { product, quantity, selectedSize, selectedMetal }];
      }

      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      return { items: newItems, total };
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const newItems = prev.items.filter(item => item.product.id !== productId);
      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      return { items: newItems, total };
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCart(prev => {
      const newItems = prev.items.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      const total = newItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      return { items: newItems, total };
    });
  };

  const clearCart = () => {
    setCart({ items: [], total: 0 });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
