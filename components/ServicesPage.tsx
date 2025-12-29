
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DynamicIcon } from './DynamicIcon';

export const ServicesPage = () => {
  const { state } = useApp();
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-[var(--primary-color)] font-bold uppercase tracking-widest text-sm">Medical Catalog</h2>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Our Healthcare <span className="text-[var(--primary-color)]">Services</span></h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">Explore our wide range of specialized medical treatments and routine care options designed for your well-being.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {state.services.map(s => (
          <div key={s.id} className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-300 group">
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-[var(--primary-color)] mb-8 group-hover:bg-[var(--primary-color)] group-hover:text-white transition-colors">
              <DynamicIcon name={s.icon} className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold mb-4">{s.title}</h4>
            <p className="text-slate-600 mb-8 leading-relaxed">{s.description}</p>
            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
              <span className="font-black text-xl text-[var(--primary-color)]">{s.price}</span>
              <Link to="/booking">
                <button className="text-sm font-black uppercase tracking-widest flex items-center gap-2 group/btn">
                  Book Now <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
