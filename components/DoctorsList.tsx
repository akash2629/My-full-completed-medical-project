
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export const DoctorsList = () => {
  const { state } = useApp();
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20 space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Our Medical <span className="text-[var(--primary-color)]">Team</span></h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto px-4">Expert specialists dedicated to your well-being. Browse our clinical team and find the right expert for your needs.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {state.doctors.map(doctor => (
          <div key={doctor.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-300 group">
             <div className="flex items-center space-x-6 mb-8">
               <img src={doctor.image} className="w-24 h-24 rounded-2xl object-cover" alt={doctor.name} />
               <div>
                 <h4 className="text-xl font-bold text-slate-900 group-hover:text-[var(--primary-color)] transition-colors">{doctor.name}</h4>
                 <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{doctor.specialty}</p>
               </div>
             </div>
             <div className="space-y-6">
                <p className="text-slate-600 text-sm leading-relaxed">{doctor.bio}</p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                   <div className="space-y-1">
                     <span className="text-[10px] uppercase font-bold text-slate-400">Experience</span>
                     <p className="text-sm font-bold text-slate-900">{doctor.experience}</p>
                   </div>
                   <div className="space-y-1">
                     <span className="text-[10px] uppercase font-bold text-slate-400">Education</span>
                     <p className="text-sm font-bold text-slate-900 line-clamp-1">{doctor.education}</p>
                   </div>
                </div>
                <Link to="/booking">
                  <button className="w-full mt-4 py-3 border-2 border-[var(--primary-color)] text-[var(--primary-color)] font-bold rounded-xl hover:bg-[var(--primary-color)] hover:text-white transition-all">
                    Consult with {doctor.name.split(' ').pop()}
                  </button>
                </Link>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};
