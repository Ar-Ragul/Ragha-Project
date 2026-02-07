
import React from 'react';

interface FinalCTAProps {
  onOpenPlanning: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenPlanning }) => {
  return (
    <section className="py-56 bg-white text-center">
      <div className="max-w-[1440px] mx-auto px-8 md:px-12">
        <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-12">
          Let's create something<br/>extraordinary.
        </h2>
        <p className="text-zinc-400 text-lg font-medium mb-16">
          Now accepting inquiries for 2024 and 2025 events.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={onOpenPlanning}
            className="bg-black text-white px-12 py-6 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-zinc-800 transition-all shadow-2xl"
          >
            Schedule a Call
          </button>
          <button className="border border-zinc-100 px-12 py-6 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-zinc-50 transition-all">
            Send Email
          </button>
        </div>
      </div>
    </section>
  );
};
