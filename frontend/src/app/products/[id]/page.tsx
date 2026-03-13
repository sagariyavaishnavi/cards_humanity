import React from 'react';
import { getProductByMedusaId } from '@/lib/payload';
import Link from 'next/link';
import Image from 'next/image';
import { AddToCartButton } from '@/components/AddToCartButton';
import { medusa } from '@/lib/medusa';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const product = await getProductByMedusaId(params.id);
  return {
    title: `${product?.name || 'Product'} | Cards Against Humanity`,
    description: product?.description || 'A party game for horrible people.',
    openGraph: {
       images: [product?.image?.url].filter(Boolean) as string[]
    }
  };
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProductByMedusaId(params.id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white p-4">
        <div className="text-center">
          <h1 className="text-4xl font-black mb-8 uppercase">Product not found</h1>
          <Link href="/" className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase transition-transform hover:scale-105 inline-block">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  let medusaProduct: any = null;
  try {
    const response = await medusa.products.list({ id: params.id });
    medusaProduct = response.products[0];
  } catch (e) {
    console.error('Failed to fetch Medusa product:', e);
  }

  const variantId = medusaProduct?.variants?.[0]?.id || `mock_variant_${product?.medusaId}`;

  return (
    <div className="min-h-screen bg-white page-fade-in pb-20">
      <div className="bg-white text-black pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <Link href="/" className="inline-block mb-12 text-zinc-500 hover:text-black font-black uppercase tracking-widest text-sm transition-colors">
            ← Back to Shop
          </Link>
          
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <div className="bg-zinc-100 aspect-square rounded-[3.5rem] overflow-hidden flex items-center justify-center p-12 sticky top-32 shadow-xl">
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
                <div className="cah-card scale-125 shadow-2xl">
                  <p>{product.name}</p>
                </div>
              )}
            </div>

            <div className="space-y-12">
              <div>
                <h1 className="text-7xl md:text-[6rem] mb-6 font-black uppercase tracking-tighter leading-none">{product.name}</h1>
                <p className="text-5xl font-black">${product.price}</p>
              </div>
              
              <div className="text-2xl font-medium leading-relaxed text-zinc-600 max-w-xl">
                <p>{product.description}</p>
              </div>

              <div className="space-y-8 max-w-md">
                <AddToCartButton variantId={variantId} />
                
                <div className="p-8 border-2 border-zinc-100 rounded-[2.5rem] bg-zinc-50 shadow-sm">
                  <p className="font-black text-xl mb-2 uppercase tracking-tight">Free shipping on orders over $50.</p>
                  <p className="text-zinc-500 font-bold">Ships within 2-3 business days. Horrible people not included.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Product Sections from CMS */}
      <div className="mt-20">
        {product.sections?.map((section: any, idx: number) => {
          if (section.blockType === 'content') {
            return (
              <section key={idx} className="bg-white text-black py-40 px-4 border-t border-zinc-50">
                <div className={`max-w-6xl mx-auto flex flex-col ${section.alignment === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-20`}>
                  <div className="flex-1">
                    <h2 className="text-7xl md:text-8xl mb-8 font-black uppercase tracking-tighter leading-[0.9]">{section.heading}</h2>
                    <div className="text-2xl font-bold leading-relaxed text-zinc-500">
                       <p>{section.body?.[0]?.children?.[0]?.text}</p>
                    </div>
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="cah-card-black rotate-3 shadow-2xl scale-110">
                      <p>Details you shouldn't care about.</p>
                      <div className="mt-auto">
                        <p className="text-[10px] uppercase font-black opacity-30 tracking-widest text-white">Cards Against Humanity</p>
                      </div>
                    </div>
                  </div>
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
                          alt={section.caption || 'Product Detail'} 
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
              <section key={idx} className="bg-black text-white py-40 px-4 overflow-hidden shadow-inner">
                 <h2 className="text-7xl md:text-8xl mb-24 text-center font-black uppercase tracking-tighter leading-none">{section.heading}</h2>
                 <div className="flex flex-wrap justify-center gap-12 md:gap-16">
                    {section.cards?.map((card: any, cidx: number) => (
                      <div 
                        key={cidx} 
                        className={card.color === 'black' ? 'cah-card-black' : 'cah-card'}
                        style={{ transform: `rotate(${Math.sin(cidx) * 8}deg)` }}
                      >
                        <p>{card.text}</p>
                        <div className="mt-auto">
                           <p className={`text-[10px] font-black uppercase ${card.color === 'black' ? 'text-zinc-600' : 'text-zinc-300'}`}>Cards Against Humanity</p>
                        </div>
                      </div>
                    ))}
                 </div>
              </section>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
