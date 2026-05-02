import React from 'react';
import AppImage from '@/components/ui/AppImage';

const stats = [
{ value: '50,000+', label: 'Women served since 2019' },
{ value: '4.9 / 5', label: 'Average product rating' },
{ value: '18', label: 'Active formulas' },
{ value: '97%', label: 'Would recommend to a friend' }];


export default function ImpactStats() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-14">
          <span className="section-num">03/</span>
          <div className="w-8 h-px bg-primary" />
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground uppercase">
            The Numbers
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-5">
            {stats?.map((stat) =>
            <div
              key={stat?.label}
              className="bg-secondary rounded-4xl p-8 border border-border space-y-3">
              
                <p className="text-4xl md:text-5xl font-black text-primary">{stat?.value}</p>
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                  {stat?.label}
                </p>
              </div>
            )}
          </div>

          {/* Image */}
          <div className="aspect-square rounded-5xl overflow-hidden shadow-2xl">
            <AppImage
              src="https://images.unsplash.com/photo-1548527121-52781ea7929f"
              alt="Group of Black women with diverse natural hairstyles laughing together, warm natural light, joyful atmosphere"
              width={700}
              height={700}
              className="w-full h-full object-cover" />
            
          </div>
        </div>
      </div>
    </section>);

}