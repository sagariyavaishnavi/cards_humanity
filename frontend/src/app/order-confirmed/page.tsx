// @ts-nocheck
import React from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function OrderConfirmedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-4 text-center">
      <div className="max-w-md">
        <CheckCircle size={100} className="mx-auto mb-8 text-green-500" />
        <h1 className="text-6xl mb-6 font-black uppercase tracking-tighter">Awesome.</h1>
        <p className="text-2xl mb-12 text-zinc-400">Your order has been placed. You are officially a horrible person.</p>
        <Link 
            href="/"
            className="inline-block bg-white text-black px-12 py-4 text-xl font-black uppercase hover:bg-zinc-200 transition-colors rounded-full shadow-2xl"
        >
          Keep Shopping
        </Link>
      </div>
    </div>
  );
}
