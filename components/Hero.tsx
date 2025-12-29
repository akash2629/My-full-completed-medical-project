
import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';

export const Hero = () => {
  const { state } = useApp();
  const { hero } = state.settings;
  return (
    <section className="relative pt-12 lg:pt-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-in slide-in-from-left duration-700">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 border border-emerald-100 rounded-full px-4 py-1 text-emerald-700 text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            <span>Trusted Healthcare Leader</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight">
            {hero.title} <span className="text-[var(--primary-color)]">{hero.highlight}</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-xl">{hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/booking"><Button className="w-full sm:w-auto px-8 py-4 text-lg">{hero.ctaPrimary}</Button></Link>
            <Link to="/services" className="w-full sm:w-auto px-8 py-4 border border-slate-200 rounded-full font-bold text-lg hover:bg-slate-50 transition-all text-center">{hero.ctaSecondary}</Link>
          </div>
        </div>
        <div className="relative animate-in zoom-in duration-700">
          <img src="https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="rounded-[3rem] shadow-2xl w-full object-cover aspect-square" alt="Modern Hospital" />
        </div>
      </div>
    </section>
  );
};
