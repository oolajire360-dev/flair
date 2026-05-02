import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function FounderSection() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-1 hidden md:block">
          <span className="section-num">01/</span>
        </div>

        {/* Text */}
        <div className="md:col-span-6 space-y-8 pt-2">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-foreground uppercase leading-tight">
            The reason<br />
            <span className="text-primary">we exist.</span>
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>
              In 2019, Amara Osei was a cosmetic chemist working for a major beauty conglomerate. She was the only Black woman on her formulation team — and the only one who noticed that every &ldquo;curl-friendly&rdquo; product they made was tested on 3A hair, not 4C.
            </p>
            <p>
              She spent 18 months formulating in her kitchen before HairBrand launched with three products and sold out in 72 hours.
            </p>
            <p>
              Five years later, HairBrand has served over 50,000 women and expanded to 18 formulas — each one tested exclusively on Black women&apos;s hair textures, from relaxed to locs to 4C natural.
            </p>
          </div>

          <div className="bg-secondary rounded-4xl p-8 space-y-3 border border-border">
            <p className="text-xl italic text-foreground leading-relaxed font-medium">
              &ldquo;I didn&apos;t start a hair brand. I started a correction. The industry had been getting it wrong for decades, and I had the chemistry background to prove it — and fix it.&rdquo;
            </p>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              Amara Osei — Founder & Chief Formulator
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="md:col-span-5 space-y-5">
          <div className="aspect-[3/4] rounded-5xl overflow-hidden shadow-2xl">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_15e7bc71c-1772265330272.png"
              alt="Amara Osei, HairBrand founder, in her formulation studio, confident expression, warm directional lighting"
              width={600}
              height={800}
              className="w-full h-full object-cover" />
            
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
            { value: '2019', label: 'Founded' },
            { value: 'Atlanta', label: 'Headquarters' },
            { value: '18', label: 'Formulas' },
            { value: '50K+', label: 'Customers' }]?.
            map((stat) =>
            <div
              key={stat?.label}
              className="bg-secondary rounded-2xl p-5 border border-border">
              
                <p className="text-2xl font-black text-foreground">{stat?.value}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mt-1">
                  {stat?.label}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}