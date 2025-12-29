
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, CheckCircle, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';
import { Booking } from '../types';

export const BookingPage = () => {
  const { state, setState } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', service: '', notes: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`https://formspree.io/f/${state.settings.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ ...form, _subject: "New Booking Request" })
      });
      if (response.ok) {
        const newB: Booking = { 
          id: Date.now().toString(), 
          patientName: form.name, 
          email: form.email, 
          phone: form.phone, 
          date: form.date, 
          time: form.time, 
          serviceId: form.service, 
          status: 'pending', 
          notes: form.notes, 
          createdAt: new Date().toISOString() 
        };
        setState(prev => ({ ...prev, bookings: [newB, ...prev.bookings] }));
        setDone(true);
      } else alert("Error submitting. Please check your Formspree ID in settings.");
    } catch (err) { alert("Network error."); }
    finally { setLoading(false); }
  };

  if (done) return (
    <div className="max-w-xl mx-auto py-32 text-center px-4 space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600"><CheckCircle className="w-10 h-10" /></div>
      <h1 className="text-3xl md:text-4xl font-extrabold">Request Sent!</h1>
      <p className="text-slate-600">We've received your appointment request. Our patient care team will contact you shortly to confirm your visit.</p>
      <Link to="/" className="inline-block"><Button>Back to Home</Button></Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-20 relative">
      <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-slate-100">
        <button 
          onClick={() => navigate(-1)} 
          className="mb-8 flex items-center space-x-2 text-slate-500 hover:text-[var(--primary-color)] transition-colors font-bold group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </button>
        <h1 className="text-3xl md:text-4xl font-extrabold mb-8 text-center text-slate-900">Book Appointment</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input required placeholder="Full Name" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] outline-none" onChange={e => setForm({...form, name: e.target.value})} />
            <input required type="email" placeholder="Email" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] outline-none" onChange={e => setForm({...form, email: e.target.value})} />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <input required type="tel" placeholder="Phone" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] outline-none" onChange={e => setForm({...form, phone: e.target.value})} />
            <select required className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] outline-none" onChange={e => setForm({...form, service: e.target.value})}>
              <option value="">Select Service</option>
              {state.services.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
            </select>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <input required type="date" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] outline-none" onChange={e => setForm({...form, date: e.target.value})} />
            <input required type="time" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] outline-none" onChange={e => setForm({...form, time: e.target.value})} />
          </div>
          <textarea placeholder="Medical Notes (Optional)" rows={4} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] outline-none" onChange={e => setForm({...form, notes: e.target.value})}></textarea>
          <Button disabled={loading} className="w-full py-5 text-xl">
            {loading && <Loader2 className="w-6 h-6 animate-spin" />}
            <span>{loading ? 'Submitting...' : 'Request Appointment'}</span>
          </Button>
        </form>
      </div>
    </div>
  );
};
