// @ts-nocheck
'use client';

import React from 'react';
import { useCart } from '@/lib/CartContext';
import { X, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export const CartDrawer = () => {
  const { cart, isOpen, setIsOpen, removeFromCart } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md flex flex-col bg-white shadow-2xl transition-transform transform translate-x-0">
          <div className="flex items-center justify-between p-6 border-b border-zinc-100">
            <h2 className="text-2xl font-black uppercase flex items-center gap-3">
              <ShoppingBag size={24} />
              Your Bag
            </h2>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-zinc-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 text-black">
            {!cart?.items?.length ? (
              <div className="text-center py-20 bg-zinc-50 rounded-3xl">
                <p className="text-zinc-500 mb-6">Your bag is empty.</p>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="bg-black text-white px-8 py-3 rounded-full font-bold uppercase transition-transform hover:scale-105"
                >
                  Go Shop
                </button>
              </div>
            ) : (
              cart.items.map((item: any) => (
                <div key={item.id} className="flex gap-6 items-center group">
                  <div className="w-24 h-24 bg-zinc-100 rounded-2xl flex items-center justify-center p-4">
                    {item.thumbnail ? (
                      <img src={item.thumbnail} alt={item.title} className="max-w-full max-h-full object-contain" />
                    ) : (
                      <div className="cah-card text-[8px] p-2 w-full h-full">CAH</div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-zinc-500 mb-4">${(item.unit_price / 100).toFixed(2)} x {item.quantity}</p>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm text-zinc-400 hover:text-red-500 underline underline-offset-4"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart?.items?.length > 0 && (
            <div className="p-6 border-t border-zinc-100 space-y-6">
              <div className="flex justify-between items-end">
                <span className="text-zinc-500 font-bold uppercase tracking-widest text-sm">Subtotal</span>
                <span className="text-3xl font-black text-black">${(cart.subtotal / 100).toFixed(2)}</span>
              </div>
              <Link 
                href="/checkout"
                className="block w-full bg-black text-white py-6 text-xl font-black uppercase text-center hover:bg-zinc-800 transition-colors rounded-full shadow-2xl"
                onClick={() => setIsOpen(false)}
              >
                Checkout
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
