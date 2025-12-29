
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Loader2, Mail, Phone, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';

export const Contact = () => {
  const { state } = useApp();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`https://formspree.io/f/${state.settings.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ ...form, _subject: `Contact Inquiry: ${form.subject}` })
      });
      if (response.ok) setDone(true);
      else alert("Error sending message. Please check your Formspree ID in admin settings.");
    } catch (err) { alert("Network error."); }
    finally { setLoading(false); }
  };

  if (done) return (
    <div className="max-w-xl mx-auto py-32 text-center px-4 space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600"><Send className="w-10 h-10" /></div>
      <h1 className="text-3xl md:text-4xl font-extrabold">Message Sent!</h1>
      <p className="text-slate-600">We've received your message and will respond shortly.</p>
      <Link to="/" className="inline-block"><Button>Back to Home</Button></Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-12 animate-in slide-in-from-left duration-700">
          <h1 className="text-4xl md:text-5xl font-extrabold">Contact <span className="text-[var(--primary-color)]">Us</span></h1>
          <p className="text-lg text-slate-600">Have a question? Reach out to our dedicated support team.</p>
          <div className="space-y-6">
            <div className="flex items-center space-x-4 p-4 bg-white rounded-3xl border border-slate-100 shadow-sm"><Mail className="text-[var(--primary-color)]" /><span>{state.settings.email}</span></div>
            <div className="flex items-center space-x-4 p-4 bg-white rounded-3xl border border-slate-100 shadow-sm"><Phone className="text-[var(--primary-color)]" /><span>{state.settings.phone}</span></div>
            <div className="flex items-center space-x-4 p-4 bg-white rounded-3xl border border-slate-100 shadow-sm"><MapPin className="text-[var(--primary-color)]" /><span>{state.settings.address}</span></div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-6 animate-in slide-in-from-right duration-700">
          <input required placeholder="Your Name" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" onChange={e => setForm({...form, name: e.target.value})} />
          <input required type="email" placeholder="Email" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" onChange={e => setForm({...form, email: e.target.value})} />
          <input required placeholder="Subject" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" onChange={e => setForm({...form, subject: e.target.value})} />
          <textarea required placeholder="Message" rows={5} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" onChange={e => setForm({...form, message: e.target.value})}></textarea>
          <Button disabled={loading} className="w-full py-5">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            <span>{loading ? 'Sending...' : 'Send Message'}</span>
          </Button>
        </form>
      </div>
    </div>
  );
};
