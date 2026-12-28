import React, { lazy, Suspense } from 'react';
import HeroSection from '../components/home/HeroSection';
import { LogoCoin } from '../components/home/Brand';

// Below-the-fold sections load as separate chunks so the hero paints first.
// Order: sector gateway cards right after the hero (development card first,
// so the core offer stays primary), then services/work/packages, FAQ, CTA.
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
  // Brand loading moment while a below-the-fold chunk arrives.
  return (
    <div
      className="flex min-h-[320px] items-center justify-center bg-[linear-gradient(180deg,#eef2ff,#fbfaf7)] dark:bg-navy-900 dark:bg-none"
      aria-hidden="true"
    >
      <LogoCoin className="h-16 w-16 animate-pulse opacity-60 shadow-[0_20px_42px_-18px_rgba(30,27,75,0.6)] ring-4 ring-white dark:ring-navy-800" />
    </div>
  );
}

export default function HomePage({ onOpenStartProject }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#eef2ff] dark:bg-navy-900">
      <HeroSection onOpenStartProject={onOpenStartProject} />
      <Suspense fallback={<SectionPlaceholder />}>
        <SectorsSection />
        <ServicesSection onOpenStartProject={onOpenStartProject} />
        <ProjectsShowcase />
        <RecentWorkSection />
        <PackagesSection onOpenStartProject={onOpenStartProject} />
        <WhyChooseUs />
        <ProcessSection />
        <FAQSection />
        <CTASection onOpenStartProject={onOpenStartProject} />
      </Suspense>
    </div>
  );
}
