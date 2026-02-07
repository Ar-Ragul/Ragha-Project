
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-32 pb-12 border-t border-zinc-50">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="size-10 bg-accent flex items-center justify-center text-white rounded-full">
                <span className="material-symbols-outlined !text-xl">all_inclusive</span>
              </div>
              <h2 className="text-accent text-xl font-bold tracking-tight">Ragha</h2>
            </div>
            <p className="text-zinc-400 text-xs font-medium leading-relaxed max-w-[200px]">
              Crafting premium experiences for clients who value sophistication and seamless execution.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300 mb-8">Company</h4>
            <ul className="space-y-4 text-xs font-bold text-zinc-500">
              <li><a href="#about" className="hover:text-black transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-black transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-black transition-colors">Portfolio</a></li>
              <li><a href="#travel" className="hover:text-black transition-colors">Travel</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300 mb-8">Social</h4>
            <ul className="space-y-4 text-xs font-bold text-zinc-500">
              <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-black transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Twitter</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300 mb-8">Newsletter</h4>
            <div className="flex border-b border-zinc-100 pb-2 group focus-within:border-black transition-colors">
              <input 
                className="bg-transparent border-none text-xs w-full focus:ring-0 px-0 placeholder:text-zinc-200 font-bold" 
                placeholder="Your Email" 
                type="email"
              />
              <button className="text-zinc-300 group-hover:text-black transition-colors">
                <span className="material-symbols-outlined !text-xl">arrow_right_alt</span>
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-zinc-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-300">
            © {new Date().getFullYear()} Ragha Events. Excellence in Execution.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[9px] font-bold uppercase tracking-widest text-zinc-300 hover:text-black">Privacy</a>
            <a href="#" className="text-[9px] font-bold uppercase tracking-widest text-zinc-300 hover:text-black">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
