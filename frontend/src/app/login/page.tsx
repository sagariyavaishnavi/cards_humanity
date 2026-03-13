// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { medusa } from '@/lib/medusa';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await medusa.auth.authenticate({ email, password });
      router.push('/');
    } catch (e) {
        alert('Login failed. Check your credentials.');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
      <div className="w-full max-w-md space-y-12">
        <div className="text-center">
            <h1 className="text-6xl font-black uppercase tracking-tighter mb-4">Login</h1>
            <p className="text-zinc-500">Welcome back, you horrible person.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <input 
            type="email" placeholder="Email" required 
            className="w-full p-6 bg-zinc-900 border border-zinc-800 rounded-3xl outline-none focus:border-white transition-colors"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input 
            type="password" placeholder="Password" required 
            className="w-full p-6 bg-zinc-900 border border-zinc-800 rounded-3xl outline-none focus:border-white transition-colors"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black py-6 text-2xl font-black uppercase hover:bg-zinc-200 transition-colors rounded-full shadow-2xl"
          >
           {loading ? "Wait..." : "Sign In"}
          </button>
        </form>

        <p className="text-center text-zinc-500">
            Don't have an account? <Link href="/register" className="text-white underline">Register here.</Link>
        </p>
      </div>
    </div>
  );
}
