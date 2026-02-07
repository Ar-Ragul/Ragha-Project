
import React from 'react';

export const TOURS = [
  {
    tag: 'Bespoke Exploration',
    title: 'The Amalfi Curated Escape',
    description: 'A surgical approach to luxury travel. Private helicopter transfers to cliffside villas and sunset yacht charters through the Tyrrhenian sea.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200'
  },
  {
    tag: 'Alpine Sanctuary',
    title: 'Swiss Alps Winter Retreat',
    description: 'Planning the tour with absolute precision. Exclusive chalet access in Zermatt coupled with private mountain guide expeditions and Michelin dining.',
    image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&q=80&w=1200'
  }
];

interface TravelProps {
  onPlanTour: (tourTitle: string) => void;
  onViewTour: (tourTitle: string) => void;
}

export const Travel: React.FC<TravelProps> = ({ onPlanTour, onViewTour }) => {
  return (
    <section className="py-40 bg-zinc-50 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.4em] text-zinc-300 mb-6">
              03 / Travel & Curations
            </span>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-8">
              Journeys<br/>Redefined.
            </h2>
            <p className="text-zinc-500 text-lg leading-relaxed font-medium">
              We extend our signature surgical precision to global travel. Every itinerary is a masterpiece of logistics and artistic vision.
            </p>
          </div>
        </div>

        <div className="space-y-40">
          {TOURS.map((tour, index) => (
            <div 
              key={tour.title} 
              className={`flex flex-col lg:flex-row items-center gap-20 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div 
                className="flex-1 w-full group overflow-hidden rounded-[30px] shadow-3xl bg-zinc-200 cursor-pointer"
                onClick={() => onViewTour(tour.title)}
              >
                <div className="relative h-full w-full">
                  <img 
                    src={tour.image} 
                    alt={tour.title}
                    className="w-full aspect-[16/10] object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-2xl">View Details</span>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-[400px]">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-400 mb-6 block">
                  {tour.tag}
                </span>
                <h3 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8 leading-tight">
                  {tour.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed mb-10 font-medium">
                  {tour.description}
                </p>
                <div className="flex flex-col gap-6 items-start">
                  <button 
                    onClick={() => onViewTour(tour.title)}
                    className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest group border-b border-zinc-200 pb-1 hover:border-black transition-all"
                  >
                    Explore Itinerary
                    <span className="material-symbols-outlined !text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </button>
                  <button 
                    onClick={() => onPlanTour(tour.title)}
                    className="bg-black text-white px-10 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all"
                  >
                    Plan Your Tour
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 text-center">
          <div className="bg-white p-20 rounded-[40px] shadow-sm border border-zinc-100 max-w-4xl mx-auto">
            <div className="size-16 bg-zinc-50 rounded-2xl flex items-center justify-center mx-auto mb-10">
              <span className="material-symbols-outlined !text-3xl">map</span>
            </div>
            <h4 className="text-3xl font-bold tracking-tighter mb-6 italic">Looking for a destination not listed?</h4>
            <p className="text-zinc-500 mb-12 font-medium max-w-xl mx-auto leading-relaxed">
              Our travel concierges specialize in the impossible. From remote desert sanctuaries to private island takeovers, we curate the world for you. Tell us your destination, and we'll handle the surgical logistics.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => onPlanTour('Custom Travel Curation')}
                className="bg-black text-white px-12 py-5 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all shadow-xl"
              >
                Inquire About Custom Tours
              </button>
              <a href="mailto:curator@ragha.events" className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1">
                Direct Concierge Line
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
