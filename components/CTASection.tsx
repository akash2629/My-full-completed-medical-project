
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from './Button';

export const CTASection = () => {
  const { state } = useApp();
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-slate-900 rounded-[3.5rem] p-8 md:p-16 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--primary-color)]/20 blur-[120px] rounded-full"></div>
        <div className="relative z-10 space-y-8">
          <h2 className="text-3xl md:text-5xl font-extrabold">Ready to Schedule Your Visit?</h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">Join thousands of patients who trust {state.settings.name} for their family's health.</p>
          <Link to="/booking" className="inline-block"><Button className="px-12 py-5 text-xl">Get Started Now</Button></Link>
        </div>
      </div>
    </section>
  );
};
