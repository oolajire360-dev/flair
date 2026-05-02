import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function RoutineBanner() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-5xl bg-[#1A0A0C] p-12 md:p-20 grid md:grid-cols-2 gap-12 items-center">
          {/* Background glow */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

          {/* Text */}
          <div className="space-y-6 relative z-10">
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              Not sure where to start?
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase leading-tight">
              Build Your<br />
              <span className="text-primary">Routine.</span>
            </h2>
            <p className="text-white/50 text-lg leading-relaxed max-w-sm">
              Take our 3-minute hair quiz and get a personalized routine built for your exact hair type, goals, and lifestyle.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/booking"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest hover:bg-accent transition-colors">
                
                Take the Quiz
              </Link>
              <Link
                href="/booking"
                className="border border-white/20 text-white px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest hover:border-white/50 transition-colors">
                
                Book a Consult
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative z-10 aspect-square rounded-4xl overflow-hidden max-h-80 mx-auto w-full">
            <AppImage
              src="https://images.unsplash.com/photo-1592231752639-4a7ffcbc1505"
              alt="Flat lay of HairBrand products arranged on cream surface with botanical accents, overhead shot"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw" />
            
          </div>
        </div>
      </div>
    </section>);

}