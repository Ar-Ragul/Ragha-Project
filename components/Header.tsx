
import React from 'react';

interface HeaderProps {
  isScrolled: boolean;
  onOpenPlanning: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isScrolled, onOpenPlanning }) => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' 
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-8 md:px-12 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 group cursor-pointer"
          onClick={() => scrollTo('home')}
        >
          <div className="size-10 bg-accent flex items-center justify-center text-white rounded-full transition-transform group-hover:scale-105">
            <span className="material-symbols-outlined !text-xl">all_inclusive</span>
          </div>
          <h2 className="text-accent text-xl font-bold tracking-tight">
            Ragha
          </h2>
        </div>
        
        <nav className="hidden lg:flex items-center gap-10">
          {[
            { name: 'About', id: 'about' },
            { name: 'Services', id: 'services' },
            { name: 'Portfolio', id: 'portfolio' },
            { name: 'Travel', id: 'travel' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-[11px] uppercase tracking-[0.2em] font-bold text-zinc-400 hover:text-black transition-colors"
            >
              {item.name}
            </button>
          ))}
        </nav>

        <button 
          onClick={onOpenPlanning}
          className="bg-black text-white px-8 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all"
        >
          Contact Us
        </button>
      </div>
    </header>
  );
};
