// @ts-nocheck
'use client';

import React, { useEffect, useState } from 'react';
import { getPageBySlug, getProducts } from '@/lib/payload';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function HomeContent() {
  const [pageData, setPageData] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const page = await getPageBySlug('home');
        const prods = await getProducts();
        setPageData(page);
        setProducts(prods);
      } catch (e) {
        console.error('Failed to fetch data:', e);
      }
    };
    fetchData();
  }, []);

  if (!pageData) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="cah-card-black animate-pulse">
        <p>CAH is loading...</p>
      </div>
    </div>
  );

  const hero = pageData.hero || {};
  const cards = hero.cards || [];

  return (
    <main className="page-fade-in bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden px-4">
        {/* Scattered Cards Background */}
        <div className="absolute inset-0 z-0 overflow-hidden opacity-30 select-none">
          {cards.map((card: any, idx: number) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.8, rotate: Math.random() * 360 }}
              animate={{ opacity: 0.15, scale: 1, rotate: Math.random() * 20 - 10 }}
              transition={{ delay: idx * 0.1, duration: 1 }}
              className={card.color === 'black' ? 'cah-card-black scatter-card' : 'cah-card scatter-card'}
              style={{ 
                left: `${(idx * 25) % 80 + 10}%`, 
                top: `${(idx * 30) % 70 + 15}%`,
              }}
            >
              <p className="text-sm">{card.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-[10rem] font-black uppercase tracking-tighter leading-none mb-12 drop-shadow-2xl"
          >
            {hero.title || "CARDS AGAINST HUMANITY"}
          </motion.h1>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-16 text-center"
          >
            <Link 
              href={hero.buttonLink || "/products/more-cah"} 
              className="bg-white text-black px-16 py-6 text-3xl font-black uppercase hover:bg-zinc-200 transition-all rounded-full shadow-2xl inline-block hover:scale-110 active:scale-95"
            >
              {hero.buttonLabel || "Shop Now"}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Content Sections from CMS */}
      <div className="relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        {pageData?.sections?.map((section: any, idx: number) => {
          if (section.blockType === 'content') {
            return (
              <section key={idx} className="bg-white text-black py-40 px-4">
                <div 
                  className={`max-w-6xl mx-auto flex flex-col ${section.alignment === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-20`}
                >
                  <motion.div 
                    initial={{ x: section.alignment === 'right' ? 50 : -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex-1"
                  >
                    <h2 className="text-7xl md:text-[5rem] mb-12 font-black uppercase leading-[0.9] tracking-tighter">{section.heading}</h2>
                    <div className="text-2xl md:text-3xl font-medium leading-relaxed max-w-2xl text-zinc-600">
                       <p>{section.body?.[0]?.children?.[0]?.text}</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ x: section.alignment === 'right' ? -50 : 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex-1 flex justify-center"
                  >
                    <div className="cah-card-black rotate-3 shadow-2xl scale-110">
                      <p>Horrible things are happening to your design.</p>
                      <div className="mt-auto overflow-hidden">
                        <p className="text-xs opacity-50 font-black">CARDS AGAINST HUMANITY</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            );
          }

          if (section.blockType === 'imageBlock') {
            return (
              <section key={idx} className="bg-zinc-100 py-40 px-4 text-center">
                 <div className="max-w-7xl mx-auto">
                    {section.image && (
                      <div className="relative aspect-video w-full mb-12 rounded-[3.5rem] overflow-hidden shadow-2xl border-4 border-white">
                        <Image 
                          src={section.image.url} 
                          alt={section.caption || 'CAH Section'} 
                          fill 
                          className="object-cover"
                          unoptimized={section.image.url.includes('localhost')}
                        />
                      </div>
                    )}
                    {section.caption && <p className="text-black font-black text-3xl uppercase tracking-tighter leading-none">{section.caption}</p>}
                 </div>
              </section>
            );
          }

          if (section.blockType === 'cardsBlock') {
            return (
              <section key={idx} className="bg-black text-white py-40 px-4 overflow-hidden border-t border-zinc-900 shadow-inner">
                 <h2 className="text-7xl md:text-[5rem] mb-24 text-center font-black uppercase drop-shadow-lg tracking-tighter leading-none">{section.heading}</h2>
                 <div className="flex flex-wrap justify-center gap-12 md:gap-16">
                    {section.cards?.map((card: any, cidx: number) => (
                      <motion.div 
                        key={cidx} 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: cidx * 0.05 }}
                        className={card.color === 'black' ? 'cah-card-black' : 'cah-card'}
                        style={{ transform: `rotate(${Math.sin(cidx) * 8}deg)` }}
                      >
                        <p>{card.text}</p>
                        <div className="mt-auto">
                           <p className={`text-[10px] font-black uppercase ${card.color === 'black' ? 'text-zinc-600' : 'text-zinc-300'}`}>Cards Against Humanity</p>
                        </div>
                      </motion.div>
                    ))}
                 </div>
              </section>
            );
          }

          return null;
        })}
      </div>

      {/* Dynamic Product Grid */}
      <section className="bg-white text-black py-40 px-4 relative z-20 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-7xl md:text-[5rem] mb-24 font-black text-center uppercase leading-none tracking-tighter">Get more stuff.</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-16">
            {products.map((product: any) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <Link href={`/products/${product.medusaId}`}>
                  <div className="bg-zinc-100 aspect-square rounded-[3.5rem] overflow-hidden flex items-center justify-center p-12 transition-all group-hover:bg-zinc-200 shadow-lg group-hover:shadow-2xl">
                    {product.image ? (
                        <div className="relative w-full h-full">
                          <Image 
                            src={product.image.url} 
                            alt={product.name} 
                            fill 
                            className="object-contain"
                            unoptimized={product.image.url.includes('localhost')}
                          />
                        </div>
                    ) : (
                      <div className="cah-card shadow-2xl rotate-2">
                        <p>{product.name}</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-10 flex justify-between items-start">
                    <div>
                      <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.9]">{product.name}</h3>
                      <p className="text-zinc-400 font-bold mt-4 uppercase text-sm tracking-widest">{product.description?.substring(0, 60)}...</p>
                    </div>
                    <span className="text-3xl font-black">${product.price}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
