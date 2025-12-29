
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, AlertCircle, Loader2, ChevronLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';

export const LoginPage = () => {
  const { setIsAdmin } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (form.email === 'importantusess@gmail.com' && form.password === 'akash1206') {
        setIsAdmin(true);
        navigate('/admin');
      } else {
        setError('Invalid credentials. Hint: importantusess@gmail.com / akash1206');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-10 space-y-8 border border-slate-100 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-2">
          <div className="inline-flex p-4 bg-emerald-100 rounded-3xl text-[var(--primary-color)] mb-4">
            <Lock className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-black text-slate-900">DOCTOR HOUSE</h1>
          <p className="text-slate-500">Practice Admin Portal</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm flex items-start gap-3 border border-red-100 animate-in fade-in duration-300">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-400 uppercase ml-2 tracking-widest">Email Address</label>
              <input 
                required
                type="email"
                placeholder="importantusess@gmail.com"
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] transition-all outline-none"
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-400 uppercase ml-2 tracking-widest">Password</label>
              <input 
                required
                type="password"
                placeholder="••••••••"
                className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-[var(--primary-color)] transition-all outline-none"
                onChange={e => setForm({ ...form, password: e.target.value })}
              />
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full py-5 text-lg">
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Lock className="w-5 h-5" />}
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
          </Button>
        </form>

        <div className="text-center">
          <Link to="/" className="text-sm font-bold text-slate-400 hover:text-slate-600 flex items-center justify-center gap-2 transition-colors">
            <ChevronLeft className="w-4 h-4" />
            Return to Public Site
          </Link>
        </div>
      </div>
    </div>
  );
};
