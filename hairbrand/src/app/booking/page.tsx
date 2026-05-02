import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingHero from '@/app/booking/components/BookingHero';
import ServicesSection from '@/app/booking/components/ServicesSection';
import BookingForm from '@/app/booking/components/BookingForm';
import StylistProfiles from '@/app/booking/components/StylistProfiles';

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header variant="solid" />
      <BookingHero />
      <ServicesSection />
      <BookingForm />
      <StylistProfiles />
      <Footer />
    </main>
  );
}