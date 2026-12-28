import React from 'react';
import ProjectsShowcase from '../components/home/ProjectsShowcase';
import CTASection from '../components/home/CTASection';

export default function ProjectsPage({ onOpenStartProject }) {
  return (
    <div className="pt-14 min-h-screen bg-white text-slate-900 dark:bg-navy-900 dark:text-white transition-colors">
      <ProjectsShowcase />
      <CTASection onOpenStartProject={onOpenStartProject} />
    </div>
  );
}

