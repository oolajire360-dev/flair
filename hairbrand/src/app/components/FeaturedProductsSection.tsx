import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const products = [
{
  id: 1,
  name: 'Deep Moisture Mask',
  tagline: 'For 4A–4C coils',
  price: '$34',
  badge: 'Best Seller',
  badgeColor: 'bg-primary text-primary-foreground',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19be518b3-1773028193916.png",
  alt: 'Dark amber glass jar of deep moisture hair mask on cream surface with botanical ingredients',
  span: 'lg:col-span-2 lg:row-span-2',
  imageHeight: 'h-[480px] lg:h-full'
},
{
  id: 2,
  name: 'Growth Serum',
  tagline: 'Scalp stimulating',
  price: '$42',
  badge: 'New',
  badgeColor: 'bg-accent text-white',
  image: "https://images.unsplash.com/photo-1637652890374-1806147e088d",
  alt: 'Sleek dark dropper bottle of hair growth serum on marble surface, clean product photography',
  span: 'lg:col-span-1',
  imageHeight: 'h-52'
},
{
  id: 3,
  name: 'Sealing Butter',
  tagline: 'Lock in moisture',
  price: '$28',
  badge: null,
  badgeColor: '',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b88a21c1-1772071380368.png",
  alt: 'Matte white jar of rich hair butter with natural shea texture, warm studio lighting',
  span: 'lg:col-span-1',
  imageHeight: 'h-52'
},
{
  id: 4,
  name: 'Scalp Oil Blend',
  tagline: 'Nourish & balance',
  price: '$38',
  badge: 'Fan Fave',
  badgeColor: 'bg-secondary text-foreground',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19c6e55ed-1772743311136.png",
  alt: 'Amber glass dropper bottle of scalp oil with dried herbs on wooden surface',
  span: 'lg:col-span-1',
  imageHeight: 'h-52'
},
{
  id: 5,
  name: 'Protective Cream',
  tagline: 'Style & protect',
  price: '$31',
  badge: null,
  badgeColor: '',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dbaf0bdc-1772486293385.png",
  alt: 'Elegant dark bottle of hair protective cream with minimalist label on neutral background',
  span: 'lg:col-span-1',
  imageHeight: 'h-52'
}];


export default function FeaturedProductsSection() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="section-num">02/</span>
              <div className="w-8 h-px bg-primary" />
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-foreground leading-none">
              The<br />
              <span className="text-primary">Collection</span>
            </h2>
          </div>
          <div className="space-y-4 max-w-xs">
            <p className="text-muted-foreground leading-relaxed">
              Every formula starts with your hair type in mind. Clean ingredients, real results.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary hover:text-accent transition-colors">
              
              Shop All Products
              <Icon name="ArrowRightIcon" size={16} variant="outline" />
            </Link>
          </div>
        </div>

        {/* Bento Grid */}
        {/* 
           BENTO AUDIT:
           Row 1: [col-1+2: DeepMoistureMask cs-2 rs-2] [col-3: GrowthSerum cs-1] [col-4: SealingButter cs-1]
           Row 2: [col-1+2: FILLED(DeepMoistureMask)] [col-3: ScalpOil cs-1] [col-4: ProtectiveCream cs-1]
           Placed 5/5 ✓
          */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {products?.map((product) =>
          <div
            key={product?.id}
            className={`product-card group bg-card rounded-4xl overflow-hidden border border-border cursor-pointer ${product?.span}`}>
            
              {/* Image */}
              <div className={`relative overflow-hidden ${product?.imageHeight}`}>
                <AppImage
                src={product?.image}
                alt={product?.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              
                {product?.badge &&
              <span
                className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${product?.badgeColor}`}>
                
                    {product?.badge}
                  </span>
              }
              </div>

              {/* Info */}
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-black text-foreground text-base tracking-tight">
                    {product?.name}
                  </h3>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">
                    {product?.tagline}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-black text-foreground text-lg">{product?.price}</span>
                  <button
                  aria-label={`Add ${product?.name} to cart`}
                  className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-accent transition-colors duration-200">
                  
                    <Icon name="PlusIcon" size={18} variant="outline" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}