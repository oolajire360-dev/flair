import React from 'react';

export default function BookingHero() {
  return (
    <section className="pt-32 pb-16 bg-[#1A0A0C]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-6 max-w-3xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              Expert Guidance
            </span>
          </div>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase text-white leading-none">
            Book a<br />
            <span className="text-primary">Consult.</span>
          </h1>
          <p className="text-white/50 text-xl leading-relaxed max-w-md">
            45 minutes with a HairBrand specialist. Walk away with a personalized routine, product picks, and a clear plan for your hair goals.
          </p>
        </div>
      </div>
    </section>
  );
}