
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, BriefcaseMedical, MapPin, Phone, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer = () => {
  const { state, isAdmin } = useApp();
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <BriefcaseMedical className="w-6 h-6 text-[var(--primary-color)]" />
              <span className="text-xl font-bold text-white tracking-tight">{state.settings.name}</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">World-class healthcare tailored to your family's unique needs.</p>
            <div className="flex space-x-4">
              {state.settings.socials.facebook && <a href={state.settings.socials.facebook} className="p-2 rounded-full bg-slate-800 hover:bg-[var(--primary-color)] transition-colors"><Facebook className="w-4 h-4" /></a>}
              {state.settings.socials.twitter && <a href={state.settings.socials.twitter} className="p-2 rounded-full bg-slate-800 hover:bg-[var(--primary-color)] transition-colors"><Twitter className="w-4 h-4" /></a>}
              {state.settings.socials.linkedin && <a href={state.settings.socials.linkedin} className="p-2 rounded-full bg-slate-800 hover:bg-[var(--primary-color)] transition-colors"><Linkedin className="w-4 h-4" /></a>}
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-6">Links</h3>
            <ul className="space-y-4 text-sm">
              {state.settings.navigation.slice(0, 4).map(l => <li key={l.id}><Link to={l.path} className="hover:text-[var(--primary-color)]">{l.name}</Link></li>)}
            </ul>
          </div>
          <div>
             <h3 className="text-white font-semibold mb-6">Patient Support</h3>
             <ul className="space-y-4 text-sm">
               <li><Link to="/booking">Book Appointment</Link></li>
               <li><Link to="/contact">Contact Support</Link></li>
               <li><Link to="/services">All Services</Link></li>
             </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3"><MapPin className="w-4 h-4 text-[var(--primary-color)]" /><span>{state.settings.address}</span></li>
              <li className="flex items-center space-x-3"><Phone className="w-4 h-4 text-[var(--primary-color)]" /><span>{state.settings.phone}</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} {state.settings.name}. All rights reserved.</p>
          {!isAdmin && (
            <Link 
              to="/login"
              className="flex items-center space-x-2 text-[10px] text-slate-600 uppercase tracking-widest font-bold hover:text-white transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Login</span>
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
};
