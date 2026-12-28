import React, { lazy, Suspense } from 'react';
import HeroSection from '../components/home/HeroSection';

// Below-the-fold sections load as separate chunks so the hero paints first.
// Order: development first (services, work, packages), specialist sectors
// further down, then FAQ and the closing call to action.
const ServicesSection = lazy(() => import('../components/home/ServicesSection'));
const ProjectsShowcase = lazy(() => import('../components/home/ProjectsShowcase'));
const RecentWorkSection = lazy(() => import('../components/home/RecentWorkSection'));
const PackagesSection = lazy(() => import('../components/home/PackagesSection'));
const WhyChooseUs = lazy(() => import('../components/home/WhyChooseUs'));
const ProcessSection = lazy(() => import('../components/home/ProcessSection'));
const SectorsSection = lazy(() => import('../components/home/SectorsSection'));
const FAQSection = lazy(() => import('../components/home/FAQSection'));
const CTASection = lazy(() => import('../components/home/CTASection'));

function SectionPlaceholder() {
  return <div className="min-h-[320px]" aria-hidden="true" />;
}

export default function HomePage({ onOpenStartProject }) {
  return (
    <div className="flex min-h-screen flex-col">
      <HeroSection onOpenStartProject={onOpenStartProject} />
      <Suspense fallback={<SectionPlaceholder />}>
        <ServicesSection onOpenStartProject={onOpenStartProject} />
        <ProjectsShowcase />
        <RecentWorkSection />
        <PackagesSection onOpenStartProject={onOpenStartProject} />
        <WhyChooseUs />
        <ProcessSection />
        <SectorsSection />
        <FAQSection />
        <CTASection onOpenStartProject={onOpenStartProject} />
      </Suspense>
    </div>
  );
}
