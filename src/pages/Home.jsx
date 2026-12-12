import React from "react";
import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import HowItWorksIntro from "../components/landing/HowItWorksIntro";
import ModelsSection from "../components/landing/ModelsSection";
import PricingSection from "../components/landing/PricingSection";
import WhoUsesSection from "../components/landing/WhoUsesSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import HowToSection from "../components/landing/HowToSection";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import FAQSection from "../components/landing/FAQSection";
import ToolsSection from "../components/landing/ToolsSection";
import CTASection from "../components/landing/CTASection";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksIntro />
        <ModelsSection />
        <PricingSection />
        <WhoUsesSection />
        <FeaturesSection />
        <HowToSection />
        <TestimonialsSection />
        <FAQSection />
        <ToolsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}