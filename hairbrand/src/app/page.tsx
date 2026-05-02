import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import FeaturedProductsSection from '@/app/components/FeaturedProductsSection';
import BrandStoryTeaser from '@/app/components/BrandStoryTeaser';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import BlogPreviewSection from '@/app/components/BlogPreviewSection';
import ContactSection from '@/app/components/ContactSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header variant="transparent" />
      <HeroSection />
      <FeaturedProductsSection />
      <BrandStoryTeaser />
      <TestimonialsSection />
      <BlogPreviewSection />
      <ContactSection />
      <Footer />
    </main>
  );
}