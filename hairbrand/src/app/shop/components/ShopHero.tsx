import React from 'react';

export default function ShopHero() {
  return (
    <section className="pt-32 pb-16 bg-[#1A0A0C]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                The Collection
              </span>
            </div>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase text-white leading-none">
              Shop<br />
              <span className="text-primary">All</span>
            </h1>
          </div>
          <p className="text-white/40 max-w-xs leading-relaxed text-lg">
            18 formulas. Every curl type. Built from the ground up for Black women&apos;s hair.
          </p>
        </div>
      </div>
    </section>
  );
}