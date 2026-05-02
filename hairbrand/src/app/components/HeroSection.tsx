import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-end pb-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_1c2e71842-1772194483270.png"
          alt="Confident Black woman with voluminous natural hair, deep shadows, rich dark studio background, dramatic side lighting"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw" />
        
        {/* Dark scrim — strong enough to read white text */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0C]/85 via-[#1A0A0C]/40 to-[#1A0A0C]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A0A0C]/60 via-transparent to-transparent" />
      </div>
      {/* Decorative number */}
      <div className="absolute top-1/3 right-8 z-10 hidden lg:block">
        <span className="text-white/5 font-black text-[180px] leading-none select-none">01</span>
      </div>
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-32">
        <div className="space-y-10 max-w-4xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-px bg-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
              Made for your crown
            </span>
          </div>

          {/* Headline */}
          <h1 className="hero-title text-white uppercase">
            Crown<br />
            <span className="text-primary">Yourself</span>
          </h1>

          {/* Subheadline */}
          <p className="text-white/70 text-lg md:text-xl max-w-md leading-relaxed font-medium">
            Premium hair care formulated for Black women. Every curl, coil, and strand — celebrated.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/shop" className="btn-primary">
              Shop the Collection
              <Icon name="ArrowRightIcon" size={16} variant="outline" />
            </Link>
            <Link href="/booking" className="btn-outline">
              Book a Consult
            </Link>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap items-center gap-8 pt-4 border-t border-white/10">
            {[
            { value: '50K+', label: 'Women served' },
            { value: '4.9★', label: 'Average rating' },
            { value: '100%', label: 'Clean ingredients' }]?.
            map((stat) =>
            <div key={stat?.label} className="space-y-1">
                <p className="text-2xl font-black text-white">{stat?.value}</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">
                  {stat?.label}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

}