
import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Award, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';

export const DoctorsSection = () => {
  const { state } = useApp();
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 text-center md:text-left">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-[var(--primary-color)] font-bold uppercase tracking-widest text-sm">Meet Our Experts</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">Our World-Class Medical Team</h3>
            <p className="text-slate-500 text-lg">Our doctors are leaders in their respective fields, dedicated to continuous learning and compassionate patient care.</p>
          </div>
          <Link to="/doctors" className="w-full md:w-auto">
            <Button className="w-full md:px-8 py-4 whitespace-nowrap">View All Specialists</Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {state.doctors.slice(0, 3).map(doctor => (
            <div key={doctor.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100">
              <div className="relative overflow-hidden aspect-[4/5]">
                <img src={doctor.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={doctor.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="flex space-x-3">
                    {doctor.socials.linkedin && <a href={doctor.socials.linkedin} className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white hover:text-slate-900 transition-colors"><Linkedin className="w-4 h-4"/></a>}
                    {doctor.socials.twitter && <a href={doctor.socials.twitter} className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white hover:text-slate-900 transition-colors"><Twitter className="w-4 h-4"/></a>}
                  </div>
                </div>
              </div>
              <div className="p-8 text-center space-y-2">
                <h4 className="text-xl font-bold text-slate-900">{doctor.name}</h4>
                <p className="text-[var(--primary-color)] font-bold text-sm uppercase tracking-wider">{doctor.specialty}</p>
                <div className="pt-4 flex justify-center items-center space-x-4 text-xs text-slate-400">
                  <div className="flex items-center gap-1"><Award className="w-3 h-3"/> {doctor.experience} Exp</div>
                  <div className="flex items-center gap-1"><GraduationCap className="w-3 h-3"/> {doctor.education.split(' ').pop()}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
