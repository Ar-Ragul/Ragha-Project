
import React from 'react';

export const WORKS = [
  {
    id: 'horizon-gala',
    tag: 'Corporate',
    title: 'Horizon Annual Gala',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '1,200', location: 'New York City', duration: '2 Days' }
  },
  {
    id: 'bennett-wedding',
    tag: 'Weddings',
    title: 'The Bennett Wedding',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '350', location: 'Lake Como', duration: '3 Days' }
  },
  {
    id: 'luxe-launch',
    tag: 'Corporate',
    title: 'Vanguard X Launch',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '500', location: 'London', duration: '1 Day' }
  }
];

// Extended works for the Archive
export const ARCHIVE_WORKS = [
  ...WORKS,
  {
    id: 'desert-retreat',
    tag: 'Private',
    title: 'Nomad Oasis Soirée',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '80', location: 'Dubai', duration: '1 Night' }
  },
  {
    id: 'tokyo-summit',
    tag: 'Corporate',
    title: 'Zenith Tech Summit',
    image: 'https://images.unsplash.com/photo-1540575861501-7ad0582371f3?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '2,500', location: 'Tokyo', duration: '4 Days' }
  },
  {
    id: 'santorini-vows',
    tag: 'Weddings',
    title: 'Aegean Blue Nuptials',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '120', location: 'Santorini', duration: '2 Days' }
  },
  {
    id: 'amazon-expedition',
    tag: 'Travel',
    title: 'Amazonia Deep-Dive',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '12', location: 'Brazil', duration: '10 Days' }
  },
  {
    id: 'oslo-symposium',
    tag: 'Corporate',
    title: 'Northern Light Symposium',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '400', location: 'Oslo', duration: '3 Days' }
  },
  {
    id: 'monaco-grand',
    tag: 'Private',
    title: 'Riviera Yacht Lounge',
    image: 'https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?auto=format&fit=crop&q=80&w=1200',
    stats: { guests: '60', location: 'Monaco', duration: '1 Day' }
  }
];

interface SelectedWorksProps {
  onProjectClick: (id: string) => void;
  onSeeAllClick: () => void;
}

export const SelectedWorks: React.FC<SelectedWorksProps> = ({ onProjectClick, onSeeAllClick }) => {
  return (
    <section className="py-40 bg-[#111] text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none">
            Selected<br/>Works
          </h2>
          <div className="max-w-xs space-y-6">
            <p className="text-zinc-500 text-sm leading-relaxed font-medium">
              A curation of our most ambitious projects, showcasing our commitment to excellence and detail.
            </p>
            <div className="h-[1px] w-20 bg-zinc-800"></div>
          </div>
        </div>

        <div className="space-y-40">
          {WORKS.map((work, index) => (
            <div 
              key={work.id} 
              className={`flex flex-col lg:flex-row items-center gap-20 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div 
                className="flex-1 w-full group overflow-hidden rounded-[40px] cursor-pointer shadow-2xl bg-zinc-900"
                onClick={() => onProjectClick(work.id)}
              >
                <div className="relative h-full w-full">
                  <img 
                    src={work.image} 
                    alt={work.title}
                    className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
                    <div className="flex gap-8">
                      {Object.entries(work.stats).map(([label, value]) => (
                        <div key={label}>
                          <span className="block text-[8px] uppercase tracking-widest text-zinc-400 font-bold mb-1">{label}</span>
                          <span className="text-xs font-bold">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-[320px]">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500 mb-6 block">
                  {work.tag}
                </span>
                <h3 className="text-4xl font-bold tracking-tighter mb-10 leading-none">
                  {work.title}
                </h3>
                <button 
                  onClick={() => onProjectClick(work.id)}
                  className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest group text-white border-b border-zinc-800 pb-1 hover:border-white transition-all"
                >
                  View Case Study 
                  <span className="material-symbols-outlined !text-sm group-hover:translate-x-1 transition-transform">arrow_outward</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 text-center">
          <button 
            onClick={onSeeAllClick}
            className="border border-zinc-800 px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all"
          >
            See All Experiences
          </button>
        </div>
      </div>
    </section>
  );
};
