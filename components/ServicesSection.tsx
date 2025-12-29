
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { DynamicIcon } from './DynamicIcon';
import { Button } from './Button';

export const ServicesSection = () => {
  const { state } = useApp();
  return (
    <section className="bg-white py-24 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-[var(--primary-color)] font-bold uppercase tracking-widest text-sm">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Comprehensive Medical Solutions</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {state.services.slice(0, 6).map(s => (
            <div key={s.id} className="p-8 rounded-3xl bg-slate-50 border border-transparent hover:border-[var(--primary-color)] hover:bg-white transition-all hover:shadow-xl">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-[var(--primary-color)] mb-6">
                <DynamicIcon name={s.icon} className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold mb-4">{s.title}</h4>
              <p className="text-slate-600 mb-6 line-clamp-3">{s.description}</p>
              <div className="font-bold text-lg text-[var(--primary-color)]">{s.price}</div>
            </div>
          ))}
        </div>
        {state.services.length > 6 && (
          <div className="mt-16 text-center">
            <Link to="/services">
              <Button variant="outline">View All Services</Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
