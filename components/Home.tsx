
import React from 'react';
import { useApp } from '../context/AppContext';
import { Hero } from './Hero';
import { ServicesSection } from './ServicesSection';
import { DoctorsSection } from './DoctorsSection';
import { TestimonialsSection } from './TestimonialsSection';
import { CTASection } from './CTASection';

export const Home = () => {
  const { state } = useApp();
  const sections = [...state.settings.sections].sort((a, b) => a.order - b.order);

  const renderSection = (id: string) => {
    switch (id) {
      case 'hero': return <Hero />;
      case 'services': return <ServicesSection />;
      case 'doctors': return <DoctorsSection />;
      case 'testimonials': return <TestimonialsSection />;
      case 'cta': return <CTASection />;
      default: return null;
    }
  };

  return (
    <div className="space-y-0">
      {sections.map(s => s.enabled && <div key={s.id}>{renderSection(s.id)}</div>)}
    </div>
  );
};
