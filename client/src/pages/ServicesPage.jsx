import React from 'react';
import SectorSamples from '../components/common/SectorSamples';
import ServicesSection from '../components/home/ServicesSection';
import CTASection from '../components/home/CTASection';
import PackagesSection from '../components/home/PackagesSection';

export default function ServicesPage({ onOpenStartProject }) {
  return (
    <div className="pt-14 min-h-screen bg-white text-slate-900 dark:bg-navy-900 dark:text-white transition-colors">
      <ServicesSection onOpenStartProject={onOpenStartProject} />
      <SectorSamples sector="dev" />
      <PackagesSection onOpenStartProject={onOpenStartProject} />
      <CTASection onOpenStartProject={onOpenStartProject} />
    </div>
  );
}
