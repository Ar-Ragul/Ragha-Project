
import React from 'react';

interface HeroProps {
  onOpenPlanning: () => void;
  onViewWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPlanning, onViewWork }) => {
  return (
    <section className="pt-40 pb-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="max-w-xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.4em] text-zinc-300 mb-8">
              Established Excellence
            </span>
            <h1 className="text-7xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-12">
              Events<br/>Redefined.
            </h1>
            <p className="text-zinc-500 text-lg leading-relaxed mb-12 max-w-sm font-medium">
              We orchestrate high-profile experiences with surgical precision and artistic vision for the world's most discerning clients.
            </p>
            <div className="flex items-center gap-10">
              <button 
                onClick={onOpenPlanning}
                className="bg-black text-white px-10 py-5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl"
              >
                Start Planning
              </button>
              <button 
                onClick={onViewWork}
                className="text-[11px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-zinc-500 hover:border-zinc-500 transition-all"
              >
                View Work
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[1/1] rounded-[40px] overflow-hidden shadow-2xl group cursor-pointer" onClick={onViewWork}>
              <img 
                alt="Luxury Event Setup" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100" 
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200"
              />
            </div>
            
            <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[30px] shadow-2xl max-w-[280px] border border-zinc-50 hidden md:block">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-300 block mb-4">Our Mission</span>
              <p className="text-sm font-medium leading-relaxed text-zinc-600">
                To transform spaces into unforgettable narratives that resonate long after the lights fade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
