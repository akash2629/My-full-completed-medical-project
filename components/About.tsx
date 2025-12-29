
import React from 'react';
import { useApp } from '../context/AppContext';

export const About = () => {
  const { state } = useApp();
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-in slide-in-from-left duration-700">
          <h1 className="text-5xl font-extrabold">About <span className="text-[var(--primary-color)]">{state.settings.name}</span></h1>
          <p className="text-lg text-slate-600 leading-relaxed">Located at {state.settings.address}, our practice has been a cornerstone of the medical community. Our goal is simple: expert care, delivered with a personal touch. We believe that technology and compassion are the two pillars of modern healing.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"><h4 className="font-bold text-2xl text-[var(--primary-color)]">{state.doctors.length}</h4><p className="text-xs text-slate-500">Specialists</p></div>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"><h4 className="font-bold text-2xl text-[var(--primary-color)]">{state.services.length}</h4><p className="text-xs text-slate-500">Services</p></div>
          </div>
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <h4 className="font-bold mb-2">Our Mission</h4>
            <p className="text-sm text-slate-500">To provide accessible, high-quality healthcare using the latest medical advancements while maintaining a patient-first philosophy.</p>
          </div>
        </div>
        <img src={state.settings.aboutImage} className="rounded-3xl shadow-xl animate-in fade-in duration-1000 object-cover aspect-video lg:aspect-square" alt="Practice Facility" />
      </div>
    </div>
  );
};
