// @ts-nocheck
'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/lib/CartContext';

export const Navbar = () => {
  const { cart, setIsOpen } = useCart();
  const [navbarData, setNavbarData] = useState<any>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const fetchNavbar = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_PAYLOAD_API_URL}/globals/navbar`);
        const data = await res.json();
        setNavbarData(data);
      } catch (e) {
        console.error('Failed to fetch navbar:', e);
      }
    };
    fetchNavbar();
  }, []);

  if (!navbarData) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-[80] bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black uppercase tracking-tighter text-white">
          {navbarData.logo || 'CAH'}
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-12">
          {navbarData.links?.map((link: any, idx: number) => (
            <Link 
              key={idx} 
              href={link.url} 
              className="text-sm font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <Link href="/login" className="text-zinc-400 hover:text-white transition-colors">
            <User size={24} />
          </Link>
          <button 
            onClick={() => setIsOpen(true)}
            className="relative text-white hover:scale-110 transition-transform"
          >
            <ShoppingBag size={24} />
            {cart?.items?.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center">
                {cart.items.length}
              </span>
            )}
          </button>
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-b border-white/10 px-6 py-8 space-y-6 flex flex-col items-center">
          {navbarData.links?.map((link: any, idx: number) => (
            <Link 
              key={idx} 
              href={link.url} 
              className="text-2xl font-black uppercase tracking-tighter text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};
