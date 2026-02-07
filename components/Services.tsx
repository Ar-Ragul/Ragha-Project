
import React from 'react';

const SERVICES = [
  {
    icon: 'business_center',
    title: 'Corporate',
    description: 'From high-stakes board retreats to global product launches, we provide seamless execution for world-class brands.',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: 'favorite',
    title: 'Weddings',
    description: 'Bespoke luxury experiences crafted for your once-in-a-lifetime. We handle the complexity so you can savor the moment.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800'
  },
  {
    icon: 'local_bar',
    title: 'Private',
    description: 'Exclusive soirées and intimate gatherings for elite private clients, designed with discretion and artistic flair.',
    image: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800'
  }
];

export const Services: React.FC = () => {
  return (
    <section className="py-40 bg-zinc-50 border-t border-zinc-100">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <div className="mb-24">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.4em] text-zinc-300 mb-6">
            02 / Expertise
          </span>
          <h2 className="text-5xl font-bold tracking-tighter mb-4">What we do best.</h2>
          <div className="w-20 h-1 bg-black"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {SERVICES.map((s) => (
            <div key={s.title} className="group cursor-pointer bg-white p-12 rounded-[40px] shadow-sm hover:shadow-2xl transition-all duration-500">
              <div className="size-16 bg-zinc-100 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-black group-hover:text-white transition-all duration-500">
                <span className="material-symbols-outlined !text-3xl">{s.icon}</span>
              </div>
              <h3 className="text-2xl font-bold mb-6 tracking-tighter">{s.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-10 font-medium">
                {s.description}
              </p>
              <div className="aspect-[16/9] rounded-[20px] overflow-hidden">
                <img 
                  src={s.image} 
                  alt={s.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
