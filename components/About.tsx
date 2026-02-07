
import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="py-40 bg-white">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
          <div className="lg:col-span-5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.4em] text-zinc-300 mb-8">
              01 / The Narrative
            </span>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-tight mb-12">
              Crafting legacies, <br/>not just events.
            </h2>
            <div className="space-y-6 text-zinc-500 text-lg leading-relaxed max-w-md font-medium">
              <p>
                Since our inception, Ragha has operated at the intersection of surgical precision and boundless artistic vision. We don't just plan gatherings; we architect moments that define cultures and cement legacies.
              </p>
              <p>
                Our team brings together veterans from high-end hospitality, fine arts, and logistics management to ensure every detail—no matter how minute—is executed with absolute perfection.
              </p>
            </div>
            <div className="mt-16 flex items-center gap-12 border-t border-zinc-100 pt-12">
              <div>
                <span className="block text-3xl font-bold tracking-tighter mb-1">12+</span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-300 font-bold">Years of Excellence</span>
              </div>
              <div>
                <span className="block text-3xl font-bold tracking-tighter mb-1">500+</span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-300 font-bold">Global Events</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 group relative">
            <div className="aspect-[4/3] rounded-[40px] overflow-hidden shadow-3xl bg-zinc-100">
              <img 
                src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200" 
                alt="Architectural Detail"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out transform group-hover:scale-105"
              />
            </div>
            <div className="absolute top-1/2 -right-12 translate-y-[-50%] hidden xl:block">
               <div className="bg-black text-white p-12 rounded-[30px] max-w-[240px] shadow-2xl">
                 <p className="text-xs font-serif italic opacity-70 mb-4">"Excellence is not an act, but a habit."</p>
                 <span className="text-[10px] font-bold uppercase tracking-widest">— Aristotle</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
