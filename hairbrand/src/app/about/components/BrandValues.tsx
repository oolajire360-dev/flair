import React from 'react';
import Icon from '@/components/ui/AppIcon';

const values = [
  {
    icon: 'BeakerIcon' as const,
    title: 'Science First',
    body: 'Every formula is developed by cosmetic chemists with deep expertise in Afro-textured hair. We test on Black women exclusively — no exceptions.',
    span: 'md:col-span-2',
    dark: true,
  },
  {
    icon: 'HeartIcon' as const,
    title: 'Community Built',
    body: 'Our product roadmap is decided by our community. Every new formula starts with a survey of 500+ customers.',
    span: 'md:col-span-1',
    dark: false,
  },
  {
    icon: 'SparklesIcon' as const,
    title: 'Clean Always',
    body: 'No sulfates, parabens, mineral oil, or synthetic fragrance. Ever. We publish every ingredient with its sourcing origin.',
    span: 'md:col-span-1',
    dark: false,
  },
  {
    icon: 'GlobeAltIcon' as const,
    title: 'Inclusive Range',
    body: 'From relaxed to locs, 3A to 4C — we formulate for every Black hair texture and celebrate every stage of every journey.',
    span: 'md:col-span-2',
    dark: true,
  },
];

export default function BrandValues() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-14">
          <span className="section-num">02/</span>
          <div className="w-8 h-px bg-primary" />
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground uppercase">
            What We Stand For
          </h2>
        </div>

        {/*
          BENTO AUDIT:
          Array has 4 cards: [ScienceFirst, CommunityBuilt, CleanAlways, InclusiveRange]
          Row 1: [col-1+2: ScienceFirst cs-2] [col-3: CommunityBuilt cs-1] [col-4: CleanAlways cs-1] -- wait, only 3 cols used, need 4
          Actually grid-cols-3:
          Row 1: [col-1+2: ScienceFirst cs-2] [col-3: CommunityBuilt cs-1]
          Row 2: [col-1: CleanAlways cs-1] [col-2+3: InclusiveRange cs-2]
          Placed 4/4 ✓
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* ScienceFirst: col-span-2 */}
          <div className="md:col-span-2 bg-[#1A0A0C] rounded-4xl p-10 space-y-6 border border-white/5">
            <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
              <Icon name="BeakerIcon" size={24} variant="outline" className="text-primary" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black text-white tracking-tight">Science First</h3>
              <p className="text-white/50 leading-relaxed">
                Every formula is developed by cosmetic chemists with deep expertise in Afro-textured hair. We test on Black women exclusively — no exceptions.
              </p>
            </div>
          </div>

          {/* CommunityBuilt: col-span-1 */}
          <div className="md:col-span-1 bg-card rounded-4xl p-10 space-y-6 border border-border">
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
              <Icon name="HeartIcon" size={24} variant="outline" className="text-primary" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black text-foreground tracking-tight">Community Built</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our product roadmap is decided by our community. Every new formula starts with a survey of 500+ customers.
              </p>
            </div>
          </div>

          {/* CleanAlways: col-span-1 */}
          <div className="md:col-span-1 bg-card rounded-4xl p-10 space-y-6 border border-border">
            <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
              <Icon name="SparklesIcon" size={24} variant="outline" className="text-primary" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black text-foreground tracking-tight">Clean Always</h3>
              <p className="text-muted-foreground leading-relaxed">
                No sulfates, parabens, mineral oil, or synthetic fragrance. Ever. We publish every ingredient with its sourcing origin.
              </p>
            </div>
          </div>

          {/* InclusiveRange: col-span-2 */}
          <div className="md:col-span-2 bg-primary rounded-4xl p-10 space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <Icon name="GlobeAltIcon" size={24} variant="outline" className="text-primary-foreground" />
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-black text-primary-foreground tracking-tight">Inclusive Range</h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                From relaxed to locs, 3A to 4C — we formulate for every Black hair texture and celebrate every stage of every journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}