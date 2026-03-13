// @ts-nocheck
import React from 'react';

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-black text-white pt-24">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 lg:gap-24 items-start">
        {/* Left Column: Image Gallery */}
        <div className="sticky top-24">
          <div className="bg-zinc-900 aspect-square rounded-[2rem] flex items-center justify-center p-12 overflow-hidden shadow-2xl relative">
             {/* Large Glossy Box Mockup */}
             <div className="w-full h-full bg-zinc-800 rounded-3xl transform rotate-3 shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-zinc-700 flex flex-col p-8 transition-transform hover:rotate-0 duration-500">
                <div className="flex-1 flex items-center justify-center">
                   <div className="text-white font-black text-6xl text-center leading-tight">
                     MORE<br/>CARDS<br/>AGAINST<br/>HUMANITY
                   </div>
                </div>
                <div className="text-zinc-500 font-bold uppercase tracking-widest text-sm">
                   Expansion Pack
                </div>
             </div>
             {/* Glossy overlay effect */}
             <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
          </div>
          <div className="flex gap-4 mt-8">
             {[1,2,3,4].map((i) => (
                <div key={i} className="w-20 h-20 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-white cursor-pointer transition-colors flex items-center justify-center">
                   <div className="w-10 h-10 bg-zinc-700 rounded-sm"></div>
                </div>
             ))}
          </div>
        </div>

        {/* Right Column: Product Info */}
        <div className="space-y-12">
          <div>
            <h1 className="text-7xl font-black mb-4 uppercase leading-none">More Cards Against Humanity</h1>
            <p className="text-2xl text-zinc-400">€29.00</p>
          </div>

          <div className="space-y-6 text-xl leading-relaxed text-zinc-300">
            <p>
              More Cards Against Humanity comes with 600 expansion cards that instantly double the replayability and girth of your deck.
            </p>
            <ul className="space-y-4 list-disc list-inside marker:text-white">
              <li>If you’ve never bought an expansion and you want more Cards Against Humanity, buy More Cards Against Humanity.</li>
              <li>It’s got all the best jokes from our old Red Box, Blue Box, and Green Box expansions, plus 50 cards we’ve never printed before.</li>
              <li>Shiny!</li>
            </ul>
          </div>

          <div className="space-y-4 pt-8">
            <button className="w-full bg-white text-black py-6 text-3xl font-black uppercase rounded-full hover:bg-zinc-200 transition-transform active:scale-95 shadow-xl">
              Add to Cart — €29
            </button>
            <p className="text-center text-zinc-500 text-sm italic">
              Ships in 1-2 business days. Horrible feelings included.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-12">
            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
               <h4 className="font-bold mb-2 uppercase text-sm text-zinc-500">Card Count</h4>
               <p className="text-2xl font-black italic">600 CARDS</p>
            </div>
            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800">
               <h4 className="font-bold mb-2 uppercase text-sm text-zinc-500">Weight</h4>
               <p className="text-2xl font-black italic">2.4 LBS</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Mockup */}
      <footer className="mt-48 py-24 border-t border-zinc-900 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-3xl font-black uppercase italic">Cards Against Humanity</div>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Safety</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Jobs</a>
            <a href="#" className="hover:text-white transition-colors">Help</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
