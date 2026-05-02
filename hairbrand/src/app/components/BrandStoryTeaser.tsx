import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function BrandStoryTeaser() {
  return (
    <section id="about" className="py-20 bg-[#1A0A0C]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-start">
        {/* Section Number */}
        <div className="md:col-span-1 hidden md:block">
          <span className="section-num text-white">03/</span>
        </div>

        {/* Left — Image + Quote */}
        <div className="md:col-span-5 space-y-8">
          <div className="aspect-[3/4] rounded-5xl overflow-hidden shadow-2xl shadow-black/50">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_16999d679-1772150528003.png"
              alt="Black woman founder in warm-lit studio, confident direct gaze, rich dark tones, close portrait"
              width={600}
              height={800}
              className="w-full h-full object-cover" />
            
          </div>
          <div className="space-y-4 pl-2 border-l-2 border-primary">
            <p className="text-lg italic text-white/60 leading-relaxed font-medium">
              &ldquo;I built HairBrand because I was tired of reading ingredient labels and finding nothing made for us. So I made it myself.&rdquo;
            </p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              Amara Osei — Founder & Formulator
            </p>
          </div>
        </div>

        {/* Right — Story Content */}
        <div className="md:col-span-6 space-y-10 pt-4 md:pt-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                Our Story
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-tight text-white uppercase">
              Hair care that<br />
              <span className="text-primary">knows you.</span>
            </h2>
          </div>

          <p className="text-xl text-white/50 leading-relaxed max-w-md">
            Founded in Atlanta in 2019, HairBrand was built from a single truth: Black women&apos;s hair deserves formulas designed with intention — not as an afterthought.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 py-8 border-y border-white/10">
            {[
            { value: '50K+', label: 'Women served' },
            { value: '18', label: 'Formulas' },
            { value: '5yr', label: 'Of research' }]?.
            map((stat) =>
            <div key={stat?.label} className="space-y-2">
                <p className="text-4xl font-black text-white">{stat?.value}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/30">
                  {stat?.label}
                </p>
              </div>
            )}
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-accent transition-colors duration-300 group">
            
            Read Our Story
            <Icon
              name="ArrowRightIcon"
              size={16}
              variant="outline"
              className="group-hover:translate-x-1 transition-transform" />
            
          </Link>
        </div>
      </div>
    </section>);

}