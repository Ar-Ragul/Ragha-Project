
import React from 'react';

const WORKS = [
  {
    tag: 'Corporate Excellence',
    title: 'Horizon Annual Gala',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200'
  },
  {
    tag: 'Luxury Wedding',
    title: 'The Bennett Wedding',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200'
  }
];

export const SelectedWorks: React.FC = () => {
  return (
    <section className="py-40 bg-[#111] text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">
            Selected<br/>Works
          </h2>
          <p className="text-zinc-500 max-w-xs text-sm leading-relaxed font-medium">
            A curation of our most ambitious projects, showcasing our commitment to excellence and detail.
          </p>
        </div>

        <div className="space-y-40">
          {WORKS.map((work, index) => (
            <div 
              key={work.title} 
              className={`flex flex-col lg:flex-row items-center gap-20 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 w-full group overflow-hidden rounded-[30px]">
                <img 
                  src={work.image} 
                  alt={work.title}
                  className="w-full aspect-video object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out cursor-pointer scale-105 hover:scale-100"
                />
              </div>
              <div className="w-full lg:w-[320px]">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500 mb-6 block">
                  {work.tag}
                </span>
                <h3 className="text-4xl font-bold tracking-tighter mb-10 leading-none">
                  {work.title}
                </h3>
                <a href="#" className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest group">
                  View Case Study 
                  <span className="material-symbols-outlined !text-sm group-hover:translate-x-1 transition-transform">arrow_outward</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 text-center">
          <button className="border border-zinc-800 px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all">
            All Projects
          </button>
        </div>
      </div>
    </section>
  );
};
