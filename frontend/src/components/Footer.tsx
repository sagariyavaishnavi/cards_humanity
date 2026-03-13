// @ts-nocheck
import React from 'react';
import { getFooter } from '@/lib/payload';
import Link from 'next/link';

export const Footer = async () => {
  const footerData = await getFooter();

  if (!footerData) return null;

  return (
    <footer className="bg-white text-black py-20 px-4 border-t border-zinc-100">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Cards Against Humanity</h2>
          <p className="text-zinc-500 font-bold">{footerData.copyright || `© ${new Date().getFullYear()} Cards Against Humanity LLC.`}</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4">
          {footerData.links?.map((link: any, idx: number) => (
            <Link 
              key={idx} 
              href={link.url || '#'} 
              className="text-lg font-black uppercase hover:text-zinc-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};
