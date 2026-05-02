import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutHero from '@/app/about/components/AboutHero';
import FounderSection from '@/app/about/components/FounderSection';
import BrandValues from '@/app/about/components/BrandValues';
import ImpactStats from '@/app/about/components/ImpactStats';
import AboutCTA from '@/app/about/components/AboutCTA';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header variant="solid" />
      <AboutHero />
      <FounderSection />
      <BrandValues />
      <ImpactStats />
      <AboutCTA />
      <Footer />
    </main>
  );
}