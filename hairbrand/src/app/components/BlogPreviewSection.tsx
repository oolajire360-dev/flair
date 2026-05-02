import React from 'react';

import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const posts = [
{
  id: 1,
  category: 'Hair Care',
  secondaryCategory: '4C Tips',
  title: '7 Ways to Retain Moisture in 4C Hair Through Every Season',
  excerpt:
  'Moisture retention is the foundation of healthy 4C hair. We break down the LOC method, sealing techniques, and the products that actually work year-round.',
  author: 'Amara Osei',
  date: 'Apr 18, 2026',
  readTime: '6 min read',
  image:
  "https://img.rocket.new/generatedImages/rocket_gen_img_1c404ed68-1772069725077.png",
  alt: 'Close-up of beautiful natural 4C coils glistening with moisture, warm studio lighting, rich dark tones'
},
{
  id: 2,
  category: 'Protective Styles',
  secondaryCategory: 'Growth',
  title: 'How to Keep Your Scalp Healthy While Wearing Braids for 6+ Weeks',
  excerpt:
  'Protective styles are powerful — but they can mask scalp issues. Here&apos;s exactly what to do between install and takedown to keep your edges strong.',
  author: 'Kezia Okafor',
  date: 'Apr 10, 2026',
  readTime: '8 min read',
  image:
  "https://images.unsplash.com/photo-1690026537813-6285dcd9a1e8",
  alt: 'Black woman with elegant braided updo, profile shot, warm amber tones, confident expression'
}];


export default function BlogPreviewSection() {
  return (
    <section id="blog" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="section-num">05/</span>
              <div className="w-8 h-px bg-primary" />
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-foreground leading-none">
              Hair<br />
              <span className="text-primary">Knowledge</span>
            </h2>
          </div>
          <div className="space-y-3 max-w-xs">
            <p className="text-muted-foreground leading-relaxed">
              Tips, tutorials, and deep dives written by and for Black women on their hair journeys.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary hover:text-accent transition-colors">
              
              All Articles
              <Icon name="ArrowRightIcon" size={16} variant="outline" />
            </a>
          </div>
        </div>

        {/* Posts — Alternating Layout */}
        <div className="flex flex-col gap-16 md:gap-20">
          {posts?.map((post, index) =>
          <article key={post?.id}>
              <div
              className={`grid gap-8 md:gap-12 sm:grid-cols-10 md:items-center ${
              index % 2 === 0 ? '' : 'direction-rtl'}`
              }>
              
                {/* Text */}
                <div
                className={`sm:col-span-5 ${
                index % 2 !== 0 ? 'md:order-2' : ''}`
                }>
                
                  <div className="mb-4 flex flex-wrap gap-3">
                    <span className="text-xs font-black uppercase tracking-widest text-primary">
                      {post?.category}
                    </span>
                    <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                      {post?.secondaryCategory}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black leading-tight text-foreground tracking-tight">
                    <a
                    href="#"
                    className="hover:text-primary transition-colors duration-200">
                    
                      {post?.title}
                    </a>
                  </h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{post?.excerpt}</p>
                  <div className="mt-5 flex items-center gap-4 text-sm">
                    <span className="font-bold text-foreground">{post?.author}</span>
                    <span className="text-muted-foreground/40">·</span>
                    <span className="text-muted-foreground">{post?.date}</span>
                    <span className="text-muted-foreground/40">·</span>
                    <span className="text-muted-foreground">{post?.readTime}</span>
                  </div>
                  <div className="mt-6">
                    <a
                    href="#"
                    className="inline-flex items-center gap-2 font-black uppercase tracking-widest text-sm text-foreground hover:text-primary transition-colors group">
                    
                      Read Article
                      <Icon
                      name="ArrowRightIcon"
                      size={16}
                      variant="outline"
                      className="group-hover:translate-x-1 transition-transform" />
                    
                    </a>
                  </div>
                </div>

                {/* Image */}
                <div
                className={`sm:col-span-5 ${
                index % 2 !== 0 ? 'md:order-1' : ''}`
                }>
                
                  <a href="#" className="block group">
                    <div className="aspect-video overflow-hidden rounded-4xl border border-border shadow-lg">
                      <AppImage
                      src={post?.image}
                      alt={post?.alt}
                      width={700}
                      height={394}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    
                    </div>
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>);

}