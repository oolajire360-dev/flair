import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ShopHero from '@/app/shop/components/ShopHero';
import ProductGrid from '@/app/shop/components/ProductGrid';
import RoutineBanner from '@/app/shop/components/RoutineBanner';

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header variant="solid" />
      <ShopHero />
      <ProductGrid />
      <RoutineBanner />
      <Footer />
    </main>
  );
}