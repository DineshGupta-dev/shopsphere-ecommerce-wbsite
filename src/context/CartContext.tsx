import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, Product } from '../types';
import toast from 'react-hot-toast';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    if (product.stock !== undefined && product.stock <= 0) {
      toast.error('Product is out of stock');
      return;
    }
    
    let shouldToastAdd = false;
    let shouldToastIncrease = false;
    let shouldToastLimit = false;
    let maxQuantityLocal = 0;

    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        const maxQuantity = product.stock || Infinity;
        const nextQuantity = Math.min(existing.quantity + 1, maxQuantity);
        
        if (existing.quantity === maxQuantity) {
          shouldToastLimit = true;
          maxQuantityLocal = maxQuantity;
          return prev;
        }

        shouldToastIncrease = true;
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: nextQuantity } : item
        );
      }
      shouldToastAdd = true;
      return [...prev, { product, quantity: 1 }];
    });

    if (shouldToastLimit) {
      toast.error(`Cannot add more than ${maxQuantityLocal} items`);
    } else if (shouldToastIncrease) {
      toast.success(`Increased ${product.name} quantity`);
    } else if (shouldToastAdd) {
      toast.success(`Added ${product.name} to cart`);
    }
  };

  const removeFromCart = (productId: string) => {
    let productName = '';
    
    setCart((prev) => {
      const existing = prev.find(item => item.product.id === productId);
      if (existing) {
        productName = existing.product.name;
      }
      return prev.filter((item) => item.product.id !== productId);
    });

    if (productName) {
      toast.success(`Removed ${productName} from cart`);
    }
  };

  const updateQuantity = (productId: string, delta: number) => {
    let shouldToastLimit = false;
    let maxQuantityLocal = 0;

    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          const maxQuantity = item.product.stock || Infinity;
          const newQuantity = Math.max(1, item.quantity + delta);
          if (newQuantity > maxQuantity) {
             shouldToastLimit = true;
             maxQuantityLocal = maxQuantity;
             return { ...item, quantity: maxQuantity };
          }
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );

    if (shouldToastLimit) {
       toast.error(`Only ${maxQuantityLocal} in stock`);
    }
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}
    >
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
