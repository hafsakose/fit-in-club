import React from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CampaignShowcase } from '@/components/CampaignShowcase';
import { ServicesGrid } from '@/components/ServicesGrid';
import { PackagesSection } from '@/components/PackagesSection';
import { FitBarSection } from '@/components/FitBarSection';
import { GoalCalculator } from '@/components/GoalCalculator';
import { ClubAtmosphere } from '@/components/ClubAtmosphere';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090A0B] text-[#F7F8FA]">
      <Navbar />
      <main>
        <HeroSection />
        <CampaignShowcase />
        <ServicesGrid />
        <PackagesSection />
        <FitBarSection />
        <GoalCalculator />
        <ClubAtmosphere />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
