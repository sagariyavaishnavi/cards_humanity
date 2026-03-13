// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { medusa } from '@/lib/medusa';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: '',
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await medusa.customers.create(formData);
      await medusa.auth.authenticate({ email: formData.email, password: formData.password });
      router.push('/');
    } catch (e) {
        alert('Registration failed. Check your details.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
      <div className="w-full max-w-md space-y-12">
        <div className="text-center">
            <h1 className="text-6xl font-black uppercase tracking-tighter mb-4">Register</h1>
            <p className="text-zinc-500">Join the horribleness.</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="text" placeholder="First Name" required 
              className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl outline-none focus:border-white transition-colors"
              onChange={(e) => setFormData({...formData, first_name: e.target.value})}
            />
            <input 
              type="text" placeholder="Last Name" required 
              className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl outline-none focus:border-white transition-colors"
              onChange={(e) => setFormData({...formData, last_name: e.target.value})}
            />
          </div>
          <input 
            type="email" placeholder="Email" required 
            className="w-full p-6 bg-zinc-900 border border-zinc-800 rounded-3xl outline-none focus:border-white transition-colors"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" placeholder="Password" required 
            className="w-full p-6 bg-zinc-900 border border-zinc-800 rounded-3xl outline-none focus:border-white transition-colors"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black py-6 text-2xl font-black uppercase hover:bg-zinc-200 transition-colors rounded-full shadow-2xl"
          >
           {loading ? "Creating..." : "Join Now"}
          </button>
        </form>

        <p className="text-center text-zinc-500">
            Already have an account? <Link href="/login" className="text-white underline">Login here.</Link>
        </p>
      </div>
    </div>
  );
}
