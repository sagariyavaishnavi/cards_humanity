// @ts-nocheck
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { medusa } from '@/lib/medusa';

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const initCart = async () => {
      const cartId = localStorage.getItem('cart_id');
      if (cartId) {
        try {
          const { cart } = await medusa.carts.retrieve(cartId);
          setCart(cart);
        } catch (e) {
          createCart();
        }
      } else {
        createCart();
      }
    };
    initCart();
  }, []);

  const createCart = async () => {
    const { cart } = await medusa.carts.create();
    localStorage.setItem('cart_id', cart.id);
    setCart(cart);
  };

  const addToCart = async (variantId: string, quantity: number = 1) => {
    if (!cart) return;
    const { cart: updatedCart } = await medusa.carts.lineItems.create(cart.id, {
      variant_id: variantId,
      quantity,
    });
    setCart(updatedCart);
    setIsOpen(true);
  };

  const removeFromCart = async (lineItemId: string) => {
    if (!cart) return;
    const { cart: updatedCart } = await medusa.carts.lineItems.delete(cart.id, lineItemId);
    setCart(updatedCart);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, isOpen, setIsOpen }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
