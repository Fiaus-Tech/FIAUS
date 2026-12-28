import React from 'react';
import HeroSection from '../components/home/HeroSection';
import SectorsSection from '../components/home/SectorsSection';
import ServicesSection from '../components/home/ServicesSection';
import ProjectsShowcase from '../components/home/ProjectsShowcase';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ProcessSection from '../components/home/ProcessSection';
import FAQSection from '../components/home/FAQSection';
import CTASection from '../components/home/CTASection';

export default function HomePage({ onOpenStartProject }) {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection onOpenStartProject={onOpenStartProject} />
      <SectorsSection />
      <ServicesSection onOpenStartProject={onOpenStartProject} />
      <ProjectsShowcase />
      <WhyChooseUs />
      <ProcessSection />
      <FAQSection />
      <CTASection onOpenStartProject={onOpenStartProject} />
    </div>
  );
}
