import React from 'react';
import Link from 'next/link';

export default function AboutCTA() {
  return (
    <section className="py-20 bg-[#1A0A0C]">
      <div className="max-w-7xl mx-auto px-6 text-center space-y-10">
        <div className="space-y-4">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
            Join the movement
          </p>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase text-white italic leading-tight">
            Your crown<br />
            <span className="text-primary">deserves this.</span>
          </h2>
          <p className="text-white/40 text-xl max-w-lg mx-auto leading-relaxed">
            Over 50,000 women have found their routine with HairBrand. Start yours today.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/shop"
            className="bg-primary text-primary-foreground px-10 py-4 rounded-full font-black uppercase tracking-[0.2em] text-sm hover:bg-accent transition-all"
          >
            Shop Products
          </Link>
          <Link
            href="/booking"
            className="border-2 border-white/20 text-white px-10 py-4 rounded-full font-black uppercase tracking-[0.2em] text-sm hover:border-white/60 transition-all"
          >
            Book a Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}