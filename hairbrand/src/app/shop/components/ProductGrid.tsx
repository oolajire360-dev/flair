'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const categories = ['All', 'Moisturizers', 'Treatments', 'Scalp Care', 'Styling'];

const allProducts = [
{
  id: 1,
  name: 'Deep Moisture Mask',
  category: 'Treatments',
  hairType: '4A–4C',
  price: 34,
  rating: 4.9,
  reviews: 1284,
  badge: 'Best Seller',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19be518b3-1773028193916.png",
  alt: 'Dark amber glass jar of deep moisture hair mask with botanical ingredients on cream surface'
},
{
  id: 2,
  name: 'Growth Serum',
  category: 'Scalp Care',
  hairType: 'All Types',
  price: 42,
  rating: 4.8,
  reviews: 876,
  badge: 'New',
  image: "https://images.unsplash.com/photo-1637652890374-1806147e088d",
  alt: 'Sleek dark dropper bottle of hair growth serum on marble surface, clean product photography'
},
{
  id: 3,
  name: 'Sealing Butter',
  category: 'Moisturizers',
  hairType: '3C–4C',
  price: 28,
  rating: 4.9,
  reviews: 2103,
  badge: null,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b88a21c1-1772071380368.png",
  alt: 'Matte white jar of rich hair sealing butter with natural shea texture, warm studio lighting'
},
{
  id: 4,
  name: 'Scalp Oil Blend',
  category: 'Scalp Care',
  hairType: 'All Types',
  price: 38,
  rating: 4.7,
  reviews: 654,
  badge: 'Fan Fave',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19c6e55ed-1772743311136.png",
  alt: 'Amber glass dropper bottle of scalp oil with dried herbs on wooden surface, warm lighting'
},
{
  id: 5,
  name: 'Protective Cream',
  category: 'Styling',
  hairType: '3A–4C',
  price: 31,
  rating: 4.8,
  reviews: 912,
  badge: null,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1dbaf0bdc-1772486293385.png",
  alt: 'Elegant dark bottle of hair protective cream with minimalist label on neutral background'
},
{
  id: 6,
  name: 'Hydrating Shampoo',
  category: 'Moisturizers',
  hairType: 'All Types',
  price: 26,
  rating: 4.6,
  reviews: 1456,
  badge: null,
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ce013b7e-1774229886309.png",
  alt: 'Sleek pump bottle of hydrating shampoo with clean label on white marble background'
},
{
  id: 7,
  name: 'Co-Wash Conditioner',
  category: 'Moisturizers',
  hairType: '4A–4C',
  price: 29,
  rating: 4.9,
  reviews: 1789,
  badge: 'Best Seller',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d1cebf71-1772073983350.png",
  alt: 'Rich conditioner bottle with creamy texture visible, soft studio lighting on clean surface'
},
{
  id: 8,
  name: 'Edge Control Gel',
  category: 'Styling',
  hairType: 'All Types',
  price: 18,
  rating: 4.7,
  reviews: 3201,
  badge: 'Fan Fave',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1689d59c3-1767611978000.png",
  alt: 'Small compact jar of edge control gel with matte finish, clean product shot on dark background'
}];


export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [addedIds, setAddedIds] = useState<number[]>([]);

  const filtered =
  activeCategory === 'All' ?
  allProducts :
  allProducts.filter((p) => p.category === activeCategory);

  const handleAdd = (id: number) => {
    setAddedIds((prev) => [...prev, id]);
    setTimeout(() => setAddedIds((prev) => prev.filter((x) => x !== id)), 2000);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) =>
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-200 ${
            activeCategory === cat ?
            'bg-primary text-primary-foreground' :
            'bg-secondary text-foreground hover:bg-muted'}`
            }>
            
              {cat}
            </button>
          )}
        </div>

        {/* Product Count */}
        <p className="text-sm text-muted-foreground font-medium mb-8">
          Showing {filtered.length} products
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((product) =>
          <div
            key={product.id}
            className="product-card group bg-card rounded-4xl overflow-hidden border border-border">
            
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <AppImage
                src={product.image}
                alt={product.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              
                {product.badge &&
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary text-primary-foreground">
                    {product.badge}
                  </span>
              }
              </div>

              {/* Info */}
              <div className="p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-black text-foreground text-base tracking-tight leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-xs text-muted-foreground font-medium mt-0.5">
                      For {product.hairType}
                    </p>
                  </div>
                  <span className="font-black text-foreground text-lg flex-shrink-0">
                    ${product.price}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) =>
                  <Icon
                    key={i}
                    name="StarIcon"
                    size={12}
                    variant={i < Math.floor(product.rating) ? 'solid' : 'outline'}
                    className="text-primary" />

                  )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {product.rating} ({product.reviews.toLocaleString()})
                  </span>
                </div>

                {/* Add to Cart */}
                <button
                onClick={() => handleAdd(product.id)}
                aria-label={`Add ${product.name} to cart`}
                className={`w-full py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                addedIds.includes(product.id) ?
                'bg-green-600 text-white' : 'bg-primary text-primary-foreground hover:bg-accent'}`
                }>
                
                  {addedIds.includes(product.id) ? '✓ Added' : 'Add to Cart'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}