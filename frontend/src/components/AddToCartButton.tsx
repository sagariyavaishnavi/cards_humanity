// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/CartContext';
import { ShoppingBag, Check } from 'lucide-react';

export const AddToCartButton = ({ variantId, disabled }: { variantId?: string, disabled?: boolean }) => {
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async () => {
    if (!variantId) return;
    setLoading(true);
    try {
      await addToCart(variantId);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      onClick={handleAddToCart}
      disabled={!variantId || loading || disabled}
      className={`w-full py-6 text-2xl font-black uppercase transition-all rounded-full shadow-2xl flex items-center justify-center gap-4 ${
        added ? 'bg-green-500 text-white' : 'bg-black text-white hover:bg-zinc-800'
      } disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {loading ? (
        <span className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></span>
      ) : added ? (
        <>
          <Check size={32} />
          Added!
        </>
      ) : (
        <>
          <ShoppingBag size={32} />
          Add to Cart
        </>
      )}
    </button>
  );
};
