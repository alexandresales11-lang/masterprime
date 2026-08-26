import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PillarsSection } from './components/PillarsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ServicesSection } from './components/ServicesSection';
import { SimulatorSection } from './components/SimulatorSection';
import { DiagnosticTool } from './components/DiagnosticTool';
import { SocialProofSection } from './components/SocialProofSection';
import { LocationSection } from './components/LocationSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#07090e] text-[#e2e8f0] flex flex-col selection:bg-[#0070F3] selection:text-white">
      {/* Top Header */}
      <Header />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* 1. Hero Showcase */}
        <Hero />

        {/* 2. 4 Core Pillars from the Brand Flyer */}
        <PillarsSection />

        {/* 3. Real Before & After Draggable Interactive Comparisons */}
        <BeforeAfterSection />

        {/* 4. Complete Services Catalog (9 Deliverables + Combos) */}
        <ServicesSection />

        {/* 5. Interactive Treatment & Budget Simulator */}
        <SimulatorSection />

        {/* 6. Vehicle Diagnostic Anatomy Tool (Raio-X) */}
        <DiagnosticTool />

        {/* 7. Social Proof: WhatsApp & Instagram Prints, Audio Reviews, Google 5-Stars */}
        <SocialProofSection />

        {/* 8. Studio Location & Interactive Map (Jacobina/BA) */}
        <LocationSection />

        {/* 9. FAQ Accordion */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />
    </div>
  );
}
