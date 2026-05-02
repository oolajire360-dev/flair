import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function AboutHero() {
  return (
    <section className="relative h-[70vh] min-h-[560px] flex items-end pb-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_1f480de73-1776114409280.png"
          alt="Black woman in creative studio space, warm directional light, deep shadows, intimate atmosphere"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw" />
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0C]/90 via-[#1A0A0C]/50 to-[#1A0A0C]/20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-32">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              Our Story
            </span>
          </div>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase text-white leading-none">
            Built<br />
            <span className="text-primary">For Us.</span>
          </h1>
          <p className="text-white/60 text-xl max-w-lg leading-relaxed">
            HairBrand was born from a refusal to accept that Black women&apos;s hair was an afterthought in the beauty industry.
          </p>
        </div>
      </div>
    </section>);

}