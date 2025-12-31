import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, addToCart, getCartItems, updateCartQuantity, removeFromCart, clearCart } from '@/lib/supabase';
import { useAuth } from './AuthContext';

interface CartContextType {
  items: CartItem[];
  loading: boolean;
  addItem: (productId: string, quantity?: number) => Promise<void>;
  updateQuantity: (cartItemId: string, quantity: number) => Promise<void>;
  removeItem: (cartItemId: string) => Promise<void>;
  clearCartItems: () => Promise<void>;
  getTotalPrice: () => number;
  getTotalItems: () => number;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  // Load cart items when user changes
  useEffect(() => {
    if (user) {
      loadCartItems();
    } else {
      setItems([]);
    }
  }, [user]);

  async function loadCartItems() {
    if (!user) return;
    
    try {
      setLoading(true);
      const cartItems = await getCartItems(user.id);
      setItems(cartItems);
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setLoading(false);
    }
  }

  async function addItem(productId: string, quantity = 1) {
    if (!user) {
      throw new Error('User must be logged in to add items to cart');
    }

    try {
      await addToCart(user.id, productId, quantity);
      await loadCartItems(); // Refresh cart
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  }

  async function updateQuantity(cartItemId: string, quantity: number) {
    try {
      await updateCartQuantity(cartItemId, quantity);
      await loadCartItems(); // Refresh cart
    } catch (error) {
      console.error('Error updating cart:', error);
      throw error;
    }
  }

  async function removeItem(cartItemId: string) {
    try {
      await removeFromCart(cartItemId);
      await loadCartItems(); // Refresh cart
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  }

  async function clearCartItems() {
    if (!user) return;
    
    try {
      await clearCart(user.id);
      setItems([]);
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  }

  function getTotalPrice(): number {
    return items.reduce((total, item) => {
      const price = item.product?.price || 0;
      return total + (price * item.quantity);
    }, 0);
  }

  function getTotalItems(): number {
    return items.reduce((total, item) => total + item.quantity, 0);
  }

  const value = {
    items,
    loading,
    addItem,
    updateQuantity,
    removeItem,
    clearCartItems,
    getTotalPrice,
    getTotalItems,
    refreshCart: loadCartItems
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}