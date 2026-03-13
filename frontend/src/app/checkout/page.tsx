// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { useCart } from '@/lib/CartContext';
import { medusa } from '@/lib/medusa';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { cart, createCart } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    address_1: '',
    city: '',
    country_code: 'us',
    postal_code: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart) return;

    setLoading(true);
    try {
      // 1. Update Cart with Email
      await medusa.carts.update(cart.id, { email: formData.email });

      // 2. Add Shipping Address
      await medusa.carts.update(cart.id, {
        shipping_address: {
          first_name: formData.first_name,
          last_name: formData.last_name,
          address_1: formData.address_1,
          city: formData.city,
          country_code: formData.country_code,
          postal_code: formData.postal_code,
        },
      });

      // 3. Select Shipping Method (Dummy)
      const { shipping_options } = await medusa.shippingOptions.listCartOptions(cart.id);
      if (shipping_options.length > 0) {
        await medusa.carts.addShippingMethod(cart.id, { option_id: shipping_options[0].id });
      }

      // 4. Create Payment Session (Dummy/Manual)
      await medusa.carts.createPaymentSessions(cart.id);
      await medusa.carts.setPaymentSession(cart.id, { provider_id: 'manual' });

      // 5. Complete Cart -> Order
      const { data } = await medusa.carts.complete(cart.id);
      
      // Clear cart
      localStorage.removeItem('cart_id');
      await createCart();
      
      router.push('/order-confirmed');
    } catch (error) {
      console.error('Checkout failed:', error);
      alert('Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!cart?.items?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
        <div className="text-center">
            <h1 className="text-4xl mb-8 font-black uppercase">Your bag is empty</h1>
            <button onClick={() => router.push('/')} className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase transition-transform hover:scale-105">
                Go Shop
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl mb-16 font-black uppercase tracking-tighter">Checkout</h1>
        
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-2xl font-bold uppercase">Shipping Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" placeholder="First Name" required 
                className="col-span-1 p-4 bg-zinc-100 rounded-2xl outline-none focus:ring-2 ring-black"
                onChange={(e) => setFormData({...formData, first_name: e.target.value})}
              />
              <input 
                type="text" placeholder="Last Name" required 
                className="col-span-1 p-4 bg-zinc-100 rounded-2xl outline-none focus:ring-2 ring-black"
                onChange={(e) => setFormData({...formData, last_name: e.target.value})}
              />
            </div>
            <input 
              type="email" placeholder="Email Address" required 
              className="w-full p-4 bg-zinc-100 rounded-2xl outline-none focus:ring-2 ring-black"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <input 
              type="text" placeholder="Address" required 
              className="w-full p-4 bg-zinc-100 rounded-2xl outline-none focus:ring-2 ring-black"
              onChange={(e) => setFormData({...formData, address_1: e.target.value})}
            />
             <div className="grid grid-cols-2 gap-4">
              <input 
                type="text" placeholder="City" required 
                className="p-4 bg-zinc-100 rounded-2xl outline-none focus:ring-2 ring-black"
                onChange={(e) => setFormData({...formData, city: e.target.value})}
              />
              <input 
                type="text" placeholder="Postal Code" required 
                className="p-4 bg-zinc-100 rounded-2xl outline-none focus:ring-2 ring-black"
                onChange={(e) => setFormData({...formData, postal_code: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl font-bold uppercase">Order Summary</h2>
            <div className="bg-zinc-50 p-8 rounded-3xl space-y-6">
              {cart.items.map((item: any) => (
                <div key={item.id} className="flex justify-between font-bold">
                  <span>{item.title} x {item.quantity}</span>
                  <span>${(item.total / 100).toFixed(2)}</span>
                </div>
              ))}
              <hr className="border-zinc-200" />
              <div className="flex justify-between items-end">
                <span className="text-zinc-500 font-bold uppercase tracking-widest text-sm">Total</span>
                <span className="text-4xl font-black">${(cart.total / 100).toFixed(2)}</span>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-6 text-2xl font-black uppercase hover:bg-zinc-800 transition-colors rounded-full shadow-2xl flex items-center justify-center"
            >
              {loading ? (
                <span className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></span>
              ) : "Place Order"}
            </button>
            <p className="text-center text-sm text-zinc-400">
               Dummy Payment Integration: Manual Payment
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
