'use client';

import React, { useState, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const reviews = [
{
  id: 1,
  name: 'Destiny Williams',
  affiliation: 'Natural Hair Blogger',
  quote: 'The Deep Moisture Mask completely transformed my 4C hair. My shrinkage actually looks good now — defined, hydrated, no frizz. I tell every woman I know about this brand.',
  imageSrc: "https://img.rocket.new/generatedImages/rocket_gen_img_193a26b6b-1767806687900.png",
  thumbnailSrc: "https://img.rocket.new/generatedImages/rocket_gen_img_193a26b6b-1767806687900.png",
  rating: 5
},
{
  id: 2,
  name: 'Kezia Okafor',
  affiliation: 'Protective Style Enthusiast',
  quote: 'I&apos;ve been transitioning for 8 months and the Growth Serum is the only thing that&apos;s kept my scalp healthy through all the manipulation. Absolutely obsessed.',
  imageSrc: "https://img.rocket.new/generatedImages/rocket_gen_img_160906bce-1773996597312.png",
  thumbnailSrc: "https://img.rocket.new/generatedImages/rocket_gen_img_160906bce-1773996597312.png",
  rating: 5
},
{
  id: 3,
  name: 'Imani Chambers',
  affiliation: 'Locs & Braids Community',
  quote: 'The Sealing Butter is my holy grail. I use it under every style and my hair retains moisture for days. Finally a brand that understands what locs actually need.',
  imageSrc: "https://img.rocket.new/generatedImages/rocket_gen_img_1b13c8d0f-1774905689462.png",
  thumbnailSrc: "https://img.rocket.new/generatedImages/rocket_gen_img_1b13c8d0f-1774905689462.png",
  rating: 5
},
{
  id: 4,
  name: 'Simone Adeyemi',
  affiliation: 'Relaxed Hair Journey',
  quote: 'As someone with relaxed hair I felt forgotten by natural hair brands. HairBrand actually has products that work WITH my texture. The consultation helped me build my entire routine.',
  imageSrc: "https://img.rocket.new/generatedImages/rocket_gen_img_1549b7514-1772140854363.png",
  thumbnailSrc: "https://img.rocket.new/generatedImages/rocket_gen_img_1549b7514-1772140854363.png",
  rating: 5
}];


export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index: number, dir: 'left' | 'right' = 'right') => {
      if (isTransitioning || index === activeIndex) return;
      setDirection(dir);
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveIndex(index);
        setIsTransitioning(false);
      }, 300);
    },
    [activeIndex, isTransitioning]
  );

  const next = () =>
  goTo((activeIndex + 1) % reviews.length, 'right');
  const prev = () =>
  goTo((activeIndex - 1 + reviews.length) % reviews.length, 'left');

  const review = reviews[activeIndex];

  const thumbnails = reviews.filter((_, i) => i !== activeIndex).slice(0, 3);

  return (
    <section id="reviews" className="py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="section-num">04/</span>
          <div className="w-8 h-px bg-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
            Real Results
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Left — Pagination + Thumbnails */}
          <div className="md:col-span-3 flex flex-row md:flex-col justify-between md:justify-start gap-6 md:gap-8">
            <div className="flex flex-row md:flex-col gap-4 md:gap-6">
              <span className="text-sm font-black text-muted-foreground font-mono">
                {String(activeIndex + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
              </span>
              <span className="text-sm font-black uppercase tracking-widest text-muted-foreground hidden md:block [writing-mode:vertical-rl] rotate-180">
                Reviews
              </span>
            </div>

            {/* Thumbnails */}
            <div className="flex flex-row md:flex-col gap-3 mt-0 md:mt-auto">
              {thumbnails.map((t) => {
                const origIdx = reviews.findIndex((r) => r.id === t.id);
                return (
                  <button
                    key={t.id}
                    onClick={() =>
                    goTo(origIdx, origIdx > activeIndex ? 'right' : 'left')
                    }
                    className="w-16 h-20 md:w-20 md:h-24 rounded-xl overflow-hidden opacity-50 hover:opacity-100 transition-opacity duration-300 flex-shrink-0"
                    aria-label={`View ${t.name}'s review`}>
                    
                    <AppImage
                      src={t.thumbnailSrc}
                      alt={t.name}
                      width={80}
                      height={96}
                      className="w-full h-full object-cover" />
                    
                  </button>);

              })}
            </div>
          </div>

          {/* Center — Main Image */}
          <div className="md:col-span-4 relative h-80 md:h-auto min-h-[420px] rounded-5xl overflow-hidden">
            <div
              className="absolute inset-0 transition-opacity duration-300"
              style={{ opacity: isTransitioning ? 0 : 1 }}>
              
              <AppImage
                src={review.imageSrc}
                alt={`${review.name}, ${review.affiliation}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw" />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0C]/60 to-transparent" />
            </div>
          </div>

          {/* Right — Quote + Nav */}
          <div className="md:col-span-5 flex flex-col justify-between md:pl-6 gap-8">
            <div
              className="pt-4 md:pt-16 transition-all duration-300"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning ?
                `translateX(${direction === 'right' ? '30px' : '-30px'})` :
                'translateX(0)'
              }}>
              
              <p className="text-sm font-black uppercase tracking-widest text-primary">
                {review.affiliation}
              </p>
              <h3 className="text-xl font-black text-foreground mt-1">{review.name}</h3>

              {/* Stars */}
              <div className="flex gap-1 mt-3">
                {Array.from({ length: review.rating }).map((_, i) =>
                <Icon
                  key={i}
                  name="StarIcon"
                  size={16}
                  variant="solid"
                  className="text-primary" />

                )}
              </div>

              <blockquote className="mt-6 text-2xl md:text-3xl font-medium leading-snug text-foreground">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                aria-label="Previous review"
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-all duration-200">
                
                <Icon name="ArrowLeftIcon" size={20} variant="outline" />
              </button>
              <button
                onClick={next}
                aria-label="Next review"
                className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-accent transition-colors duration-200">
                
                <Icon name="ArrowRightIcon" size={20} variant="outline" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>);

}