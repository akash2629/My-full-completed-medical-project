
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, BriefcaseMedical } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { state } = useApp();
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 glass-nav border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-[var(--primary-color)] p-2 rounded-lg">
                <BriefcaseMedical className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">{state.settings.name}</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {state.settings.navigation.map((link) => (
              <Link 
                key={link.id} 
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[var(--primary-color)] ${
                  location.pathname === link.path ? 'text-[var(--primary-color)]' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/booking">
              <Button className="px-5 py-2.5 text-sm">Book Appointment</Button>
            </Link>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-2 animate-in slide-in-from-top duration-300">
           {state.settings.navigation.map((link) => (
              <Link key={link.id} to={link.path} onClick={() => setIsOpen(false)} className="block py-3 text-slate-600 font-bold border-b border-slate-50">{link.name}</Link>
           ))}
           <Link to="/booking" onClick={() => setIsOpen(false)} className="block py-3 text-[var(--primary-color)] font-bold">Book Appointment</Link>
        </div>
      )}
    </nav>
  );
};
