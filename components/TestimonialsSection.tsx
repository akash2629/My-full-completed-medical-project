
import React from 'react';
import { Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const TestimonialsSection = () => {
  const { state } = useApp();
  if (state.testimonials.length === 0) return null;
  return (
    <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h3 className="text-3xl font-extrabold text-center mb-12">Patient Testimonials</h3>
      <div className="grid md:grid-cols-2 gap-8">
        {state.testimonials.map(t => (
          <div key={t.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 relative">
            <div className="flex items-center space-x-4 mb-6">
              <img src={t.avatar} className="w-16 h-16 rounded-full border-2 border-[var(--primary-color)]" alt={t.name} />
              <div>
                <h5 className="font-bold">{t.name}</h5>
                <span className="text-sm text-slate-500">{t.role}</span>
              </div>
            </div>
            <p className="italic text-slate-600 leading-relaxed text-lg">"{t.content}"</p>
            <div className="flex mt-6 space-x-1">{[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
