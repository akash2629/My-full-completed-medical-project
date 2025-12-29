
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, Calendar, FileText, User, Activity, MessageSquare, 
  Palette, Settings, BriefcaseMedical, Menu, X, ExternalLink, LogOut,
  Users, Clock, Award, ShieldCheck, ChevronRight, CheckCircle, Trash2,
  Edit2, Sparkles, Loader2, Save, Eye, EyeOff, GripVertical, Image as ImageIcon,
  AlertCircle, Plus, Star, Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';
import { GeminiService } from '../services/geminiService';
import { Booking, BlogPost, Doctor, Service, Testimonial } from '../types';

export const AdminDashboard = () => {
  const { state, setState, setIsAdmin } = useApp();
  const [tab, setTab] = useState<'overview' | 'bookings' | 'cms' | 'doctors' | 'services' | 'testimonials' | 'design' | 'settings'>('overview');
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  
  const [aiLoading, setAiLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleTabChange = (newTab: any) => {
    setTab(newTab);
    setEditingPost(null);
    setEditingDoctor(null);
    setEditingService(null);
    setEditingTestimonial(null);
    setIsSidebarOpen(false);
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setState(prev => ({
      ...prev,
      bookings: prev.bookings.map(b => b.id === id ? { ...b, status } : b)
    }));
  };

  const toggleSection = (id: string) => {
    setState(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        sections: prev.settings.sections.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s)
      }
    }));
  };

  const reorderSection = (id: string, dir: number) => {
    const sections = [...state.settings.sections].sort((a, b) => a.order - b.order);
    const idx = sections.findIndex(s => s.id === id);
    if ((idx === 0 && dir === -1) || (idx === sections.length - 1 && dir === 1)) return;
    const neighbor = sections[idx + dir];
    const target = sections[idx];
    const tempOrder = target.order;
    target.order = neighbor.order;
    neighbor.order = tempOrder;
    setState(prev => ({ ...prev, settings: { ...prev.settings, sections: [...sections] } }));
  };

  const generateAIBlog = async () => {
    const topic = prompt("Enter a clinical topic for AI content generation:");
    if (!topic) return;
    setAiLoading(true);
    const gemini = new GeminiService();
    try {
      const data = await gemini.generateBlogPost(topic);
      const seo = await gemini.optimizeSEO(data.content);
      const newPost: BlogPost = {
        id: Date.now().toString(),
        ...data,
        category: 'Health Insights',
        date: new Date().toISOString().split('T')[0],
        image: `https://picsum.photos/seed/${Date.now()}/800/400`,
        slug: data.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
        status: 'published',
        seo
      };
      setState(prev => ({ ...prev, posts: [newPost, ...prev.posts] }));
    } catch (e) {
      alert("AI content generation encountered an error.");
    } finally {
      setAiLoading(false);
    }
  };

  const startAddingDoctor = () => {
    setEditingDoctor({
      id: Date.now().toString(),
      name: '',
      specialty: '',
      bio: '',
      image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=400',
      experience: '5 Years',
      education: 'Medical University',
      socials: {}
    });
  };

  const startAddingPost = () => {
    setEditingPost({
      id: Date.now().toString(),
      title: '',
      excerpt: '',
      content: '',
      category: 'General Health',
      date: new Date().toISOString().split('T')[0],
      image: 'https://picsum.photos/seed/new/800/400',
      slug: '',
      status: 'draft',
      seo: { metaTitle: '', metaDescription: '' }
    });
  };

  const startAddingService = () => {
    setEditingService({
      id: Date.now().toString(),
      title: '',
      description: '',
      price: '$0.00',
      icon: 'Activity'
    });
  };

  const startAddingTestimonial = () => {
    setEditingTestimonial({
      id: Date.now().toString(),
      name: '',
      role: '',
      content: '',
      rating: 5,
      avatar: 'https://i.pravatar.cc/150?u=' + Date.now()
    });
  };

  const StatsCard = ({ icon: Icon, label, value, color }: any) => (
    <div className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-4 md:gap-6">
      <div className={`p-3 md:p-4 rounded-2xl ${color} text-white shrink-0`}>
        <Icon className="w-6 h-6 md:w-8 md:h-8" />
      </div>
      <div>
        <span className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest block">{label}</span>
        <h4 className="text-2xl md:text-3xl font-black text-slate-900">{value}</h4>
      </div>
    </div>
  );

  const menuItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'bookings', icon: Calendar, label: 'Appointments' },
    { id: 'cms', icon: FileText, label: 'Blog & Education' },
    { id: 'doctors', icon: User, label: 'Clinical Team' },
    { id: 'services', icon: Activity, label: 'Medical Services' },
    { id: 'testimonials', icon: MessageSquare, label: 'Patient Reviews' },
    { id: 'design', icon: Palette, label: 'Visual Design' },
    { id: 'settings', icon: Settings, label: 'System Settings' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Mobile Top Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-slate-900 text-white sticky top-0 z-[60]">
        <div className="flex items-center space-x-2">
          <BriefcaseMedical className="w-6 h-6 text-[var(--primary-color)]" />
          <span className="font-black italic tracking-tighter">DOCTOR HOUSE</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 bg-slate-800 rounded-xl">
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[55] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 w-72 bg-slate-900 text-white p-6 flex flex-col space-y-8 z-[60] transition-transform duration-300 transform
        lg:translate-x-0 lg:sticky lg:h-screen shrink-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="hidden lg:flex items-center space-x-3 text-2xl font-black italic tracking-tighter shrink-0 mb-4">
          <BriefcaseMedical className="w-8 h-8 text-[var(--primary-color)]" />
          <span>DOCTOR HOUSE</span>
        </div>
        
        <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
          {menuItems.map(m => (
            <button 
              key={m.id} 
              onClick={() => handleTabChange(m.id as any)} 
              className={`w-full flex items-center space-x-3 px-5 py-4 rounded-2xl transition-all ${tab === m.id ? 'bg-[var(--primary-color)] shadow-xl text-white' : 'hover:bg-slate-800 text-slate-400 hover:text-white'}`}
            >
              <m.icon className="w-5 h-5" />
              <span className="font-bold text-sm">{m.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <Link to="/" target="_blank" className="flex items-center space-x-3 px-5 py-3 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-all text-sm font-bold">
            <ExternalLink className="w-4 h-4" />
            <span>Public Site</span>
          </Link>
          <button onClick={() => setIsAdmin(false)} className="w-full flex items-center space-x-3 px-5 py-4 rounded-2xl hover:bg-red-500/10 text-red-400 font-bold transition-all border border-transparent hover:border-red-500/20">
            <LogOut className="w-5 h-5" />
            <span>Exit Portal</span>
          </button>
        </div>
      </aside>

      {/* Main Content Panel */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
        <header className="mb-8 md:mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 capitalize tracking-tight">
              {editingDoctor ? 'Specialist Profile' : editingPost ? 'Drafting Article' : editingService ? 'Service Details' : editingTestimonial ? 'Patient Review' : tab}
            </h2>
            <p className="text-slate-500 text-sm md:text-base">Control every aspect of your medical practice portal.</p>
          </div>
          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            {tab === 'cms' && !editingPost && (
              <>
                <Button onClick={generateAIBlog} disabled={aiLoading} className="text-sm">
                  {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>AI Gen Content</span>
                </Button>
                <Button variant="outline" onClick={startAddingPost} className="text-sm">
                  <Plus className="w-4 h-4" />
                  <span>Manual Draft</span>
                </Button>
              </>
            )}
            {tab === 'doctors' && !editingDoctor && (
              <Button onClick={startAddingDoctor} className="w-full sm:w-auto text-sm">
                <Plus className="w-4 h-4" />
                <span>Onboard Specialist</span>
              </Button>
            )}
            {tab === 'services' && !editingService && (
              <Button onClick={startAddingService} className="w-full sm:w-auto text-sm">
                <Plus className="w-4 h-4" />
                <span>Define Service</span>
              </Button>
            )}
            {tab === 'testimonials' && !editingTestimonial && (
              <Button onClick={startAddingTestimonial} className="w-full sm:w-auto text-sm">
                <Plus className="w-4 h-4" />
                <span>Add Review</span>
              </Button>
            )}
          </div>
        </header>

        {tab === 'overview' && (
          <div className="space-y-8 md:space-y-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              <StatsCard icon={Users} label="Registered Patients" value={state.bookings.length + 420} color="bg-blue-600" />
              <StatsCard icon={Clock} label="Awaiting Consultation" value={state.bookings.filter(b => b.status === 'pending').length} color="bg-amber-500" />
              <StatsCard icon={Award} label="Clinical Experts" value={state.doctors.length} color="bg-emerald-600" />
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
               <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                    <h4 className="font-black text-xl">Recent Bookings</h4>
                    <button onClick={() => setTab('bookings')} className="text-sm font-bold text-[var(--primary-color)]">View Queue</button>
                  </div>
                  <div className="flex-1 divide-y divide-slate-50">
                    {state.bookings.slice(0, 5).map(b => (
                      <div key={b.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 shrink-0"><User className="w-5 h-5" /></div>
                          <div className="min-w-0">
                            <h5 className="font-bold text-slate-900 truncate">{b.patientName}</h5>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">{b.date} • {b.time}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                          b.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                          'bg-red-100 text-red-700'
                        }`}>{b.status}</span>
                      </div>
                    ))}
                    {state.bookings.length === 0 && <div className="p-12 text-center text-slate-300 italic font-bold">Waiting for patients...</div>}
                  </div>
               </div>

               <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                  <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                    <h4 className="font-black text-xl">Clinical Team</h4>
                    <button onClick={() => setTab('doctors')} className="text-sm font-bold text-[var(--primary-color)]">Staff Roster</button>
                  </div>
                  <div className="flex-1 divide-y divide-slate-50">
                    {state.doctors.slice(0, 5).map(d => (
                      <div key={d.id} className="p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                        <img src={d.image} className="w-12 h-12 rounded-xl object-cover shrink-0" alt="" />
                        <div>
                          <h5 className="font-bold text-slate-900">{d.name}</h5>
                          <p className="text-xs text-slate-400">{d.specialty}</p>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl overflow-hidden min-h-[600px]">
          {tab === 'bookings' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap lg:whitespace-normal">
                <thead className="bg-slate-50 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] border-b border-slate-100">
                  <tr>
                    <th className="p-6 md:p-8">Patient Profile</th>
                    <th className="p-6 md:p-8">Schedule</th>
                    <th className="p-6 md:p-8 hidden md:table-cell">Intake Notes</th>
                    <th className="p-6 md:p-8">Status</th>
                    <th className="p-6 md:p-8 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {state.bookings.map(b => (
                    <tr key={b.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-6 md:p-8">
                        <div className="font-black text-slate-900">{b.patientName}</div>
                        <div className="text-xs text-slate-400">{b.email}</div>
                      </td>
                      <td className="p-6 md:p-8">
                        <div className="text-sm font-bold text-slate-600">{b.date}</div>
                        <div className="text-xs text-slate-400">{b.time}</div>
                      </td>
                      <td className="p-6 md:p-8 hidden md:table-cell">
                        <p className="text-xs text-slate-500 max-w-xs italic line-clamp-1">"{b.notes || 'No notes.'}"</p>
                      </td>
                      <td className="p-6 md:p-8">
                        <span className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-2 ${
                          b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' : 
                          b.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                          'bg-red-50 text-red-500'
                        }`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${b.status === 'confirmed' ? 'bg-emerald-500' : b.status === 'pending' ? 'bg-amber-500' : 'bg-red-500'}`}></div>
                          {b.status}
                        </span>
                      </td>
                      <td className="p-6 md:p-8 text-right">
                        <div className="flex justify-end gap-2">
                          {b.status === 'pending' && (
                            <button onClick={() => updateBookingStatus(b.id, 'confirmed')} className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-500 hover:text-white transition-all"><CheckCircle className="w-5 h-5" /></button>
                          )}
                          <button onClick={() => setState(prev => ({ ...prev, bookings: prev.bookings.filter(x => x.id !== b.id) }))} className="p-2.5 bg-slate-100 text-slate-400 rounded-xl hover:bg-red-500 hover:text-white transition-all"><Trash2 className="w-5 h-5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {state.bookings.length === 0 && (
                    <tr><td colSpan={5} className="p-24 text-center text-slate-300 font-bold uppercase tracking-widest text-xs">Awaiting Intake Forms</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'doctors' && (
            <div className="p-6 md:p-12">
              {editingDoctor ? (
                <div className="max-w-4xl space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                     <div className="space-y-6">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-[2.5rem] shadow-xl bg-slate-100 flex items-center justify-center">
                          {editingDoctor.image ? <img src={editingDoctor.image} className="w-full h-full object-cover" alt="" /> : <ImageIcon className="w-12 h-12 text-slate-300" />}
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Photo URL</label>
                          <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none" placeholder="Image URL" value={editingDoctor.image} onChange={e => setEditingDoctor({...editingDoctor, image: e.target.value})} />
                        </div>
                     </div>
                     <div className="space-y-6">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Specialist Name</label>
                          <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 font-bold outline-none" value={editingDoctor.name} onChange={e => setEditingDoctor({...editingDoctor, name: e.target.value})} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Focus / Specialty</label>
                          <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none" value={editingDoctor.specialty} onChange={e => setEditingDoctor({...editingDoctor, specialty: e.target.value})} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Clinical Exp.</label>
                            <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none" value={editingDoctor.experience} onChange={e => setEditingDoctor({...editingDoctor, experience: e.target.value})} />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Education</label>
                            <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none" value={editingDoctor.education} onChange={e => setEditingDoctor({...editingDoctor, education: e.target.value})} />
                          </div>
                        </div>
                     </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Clinical Bio</label>
                    <textarea className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none" rows={6} value={editingDoctor.bio} onChange={e => setEditingDoctor({...editingDoctor, bio: e.target.value})} />
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button onClick={() => {
                      const exists = state.doctors.find(d => d.id === editingDoctor.id);
                      setState(prev => ({ 
                        ...prev, 
                        doctors: exists 
                          ? prev.doctors.map(d => d.id === editingDoctor.id ? editingDoctor : d)
                          : [...prev.doctors, editingDoctor]
                      })); 
                      setEditingDoctor(null); 
                    }} className="w-full sm:w-auto"><Save className="w-5 h-5" /> Save Record</Button>
                    <Button variant="outline" onClick={() => setEditingDoctor(null)} className="w-full sm:w-auto">Cancel</Button>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {state.doctors.map(doctor => (
                    <div key={doctor.id} className="bg-slate-50/50 p-6 rounded-[2.5rem] border border-slate-100 flex flex-col hover:bg-white hover:shadow-2xl transition-all duration-500">
                       <div className="flex items-center gap-4 mb-6">
                          <img src={doctor.image} className="w-16 h-16 rounded-2xl object-cover shadow-lg shrink-0" alt="" />
                          <div className="min-w-0">
                            <h5 className="font-black text-slate-900 truncate">{doctor.name}</h5>
                            <p className="text-[10px] font-bold text-[var(--primary-color)] uppercase truncate">{doctor.specialty}</p>
                          </div>
                       </div>
                       <p className="text-xs text-slate-500 line-clamp-3 italic mb-6 flex-1 leading-relaxed">"{doctor.bio}"</p>
                       <div className="flex gap-2">
                          <button onClick={() => setEditingDoctor(doctor)} className="flex-1 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase hover:bg-[var(--primary-color)] hover:text-white transition-all flex items-center justify-center gap-2 transition-all"><Edit2 className="w-3.5 h-3.5" /> Modify</button>
                          <button onClick={() => { if(confirm("Terminate specialist profile?")) setState(prev => ({ ...prev, doctors: prev.doctors.filter(d => d.id !== doctor.id) })) }} className="p-3 bg-white border border-slate-200 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all"><Trash2 className="w-4 h-4" /></button>
                       </div>
                    </div>
                  ))}
                  {state.doctors.length === 0 && <div className="col-span-full p-24 text-center text-slate-300 font-bold uppercase tracking-widest">No clinical staff assigned</div>}
                </div>
              )}
            </div>
          )}

          {tab === 'cms' && (
            <div className="p-6 md:p-12">
              {editingPost ? (
                <div className="max-w-5xl space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
                    <div className="lg:col-span-2 space-y-8">
                       <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Headline</label>
                          <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 font-bold text-xl outline-none" value={editingPost.title} onChange={e => setEditingPost({...editingPost, title: e.target.value})} />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Clinical Depth (Markdown)</label>
                          <textarea className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 font-mono text-sm outline-none" rows={18} value={editingPost.content} onChange={e => setEditingPost({...editingPost, content: e.target.value})} />
                       </div>
                    </div>
                    <div className="space-y-8">
                       <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Cover Media</label>
                          <div className="aspect-video bg-slate-100 rounded-2xl overflow-hidden mb-4 shadow-sm flex items-center justify-center">
                            {editingPost.image ? <img src={editingPost.image} className="w-full h-full object-cover" alt="" /> : <ImageIcon className="w-8 h-8 text-slate-300" />}
                          </div>
                          <input className="w-full px-4 py-3 rounded-xl bg-slate-50 ring-1 ring-slate-200 text-xs outline-none" placeholder="Image URL" value={editingPost.image} onChange={e => setEditingPost({...editingPost, image: e.target.value})} />
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Domain</label>
                          <select className="w-full px-4 py-3 rounded-xl bg-slate-50 ring-1 ring-slate-200 font-bold outline-none" value={editingPost.category} onChange={e => setEditingPost({...editingPost, category: e.target.value})}>
                             <option>Health Tips</option>
                             <option>Medical Tech</option>
                             <option>Preventative Care</option>
                             <option>Clinical Research</option>
                          </select>
                       </div>
                       <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Brief Summary</label>
                          <textarea className="w-full px-4 py-3 rounded-xl bg-slate-50 ring-1 ring-slate-200 text-xs outline-none" rows={4} value={editingPost.excerpt} onChange={e => setEditingPost({...editingPost, excerpt: e.target.value})} />
                       </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 border-t border-slate-100 pt-8">
                    <Button onClick={() => { 
                      const exists = state.posts.find(p => p.id === editingPost.id);
                      setState(prev => ({ 
                        ...prev, 
                        posts: exists 
                          ? prev.posts.map(p => p.id === editingPost.id ? editingPost : p)
                          : [editingPost, ...prev.posts]
                      })); 
                      setEditingPost(null); 
                    }} className="w-full sm:w-auto"><Save className="w-5 h-5" /> Publish Article</Button>
                    <Button variant="outline" onClick={() => setEditingPost(null)} className="w-full sm:w-auto">Cancel</Button>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
                  {state.posts.map(post => (
                    <div key={post.id} className="bg-slate-50/50 rounded-[2.5rem] overflow-hidden border border-slate-100 flex flex-col group hover:bg-white hover:shadow-2xl transition-all duration-500">
                       <div className="relative h-44 overflow-hidden">
                         <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="" />
                         <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] font-black uppercase text-[var(--primary-color)] shadow-sm">{post.category}</div>
                       </div>
                       <div className="p-6 md:p-8 flex-1 flex flex-col">
                          <h5 className="font-black text-slate-900 text-lg mb-3 line-clamp-1">{post.title}</h5>
                          <p className="text-xs text-slate-500 line-clamp-3 mb-6 flex-1 leading-relaxed">"{post.excerpt}"</p>
                          <div className="flex gap-2">
                            <button onClick={() => setEditingPost(post)} className="flex-1 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase hover:bg-[var(--primary-color)] hover:text-white transition-all flex items-center justify-center gap-2"><Edit2 className="w-3.5 h-3.5" /> Revise</button>
                            <button onClick={() => { if(confirm("Remove this article?")) setState(prev => ({ ...prev, posts: prev.posts.filter(p => p.id !== post.id) })) }} className="p-3 bg-white border border-slate-200 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all"><Trash2 className="w-4 h-4" /></button>
                          </div>
                       </div>
                    </div>
                  ))}
                  {state.posts.length === 0 && <div className="col-span-full p-24 text-center text-slate-300 font-bold uppercase tracking-widest">Awaiting healthcare publications</div>}
                </div>
              )}
            </div>
          )}

          {tab === 'services' && (
            <div className="p-6 md:p-12">
              {editingService ? (
                <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="space-y-6 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Service Title</label>
                        <input className="w-full px-5 py-4 rounded-2xl bg-white ring-1 ring-slate-200 font-bold outline-none focus:ring-2 focus:ring-[var(--primary-color)]" value={editingService.title} onChange={e => setEditingService({...editingService, title: e.target.value})} />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Rate / Fee</label>
                        <input className="w-full px-5 py-4 rounded-2xl bg-white ring-1 ring-slate-200 font-black text-[var(--primary-color)] outline-none" value={editingService.price} onChange={e => setEditingService({...editingService, price: e.target.value})} />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Description</label>
                        <textarea className="w-full px-5 py-4 rounded-2xl bg-white ring-1 ring-slate-200 outline-none" rows={4} value={editingService.description} onChange={e => setEditingService({...editingService, description: e.target.value})} />
                     </div>
                  </div>
                  <div className="flex gap-4">
                    <Button onClick={() => {
                      const exists = state.services.find(s => s.id === editingService.id);
                      setState(prev => ({ 
                        ...prev, 
                        services: exists 
                          ? prev.services.map(s => s.id === editingService.id ? editingService : s)
                          : [...prev.services, editingService]
                      })); 
                      setEditingService(null); 
                    }} className="flex-1"><Save className="w-5 h-5" /> Save Service</Button>
                    <Button variant="outline" onClick={() => setEditingService(null)}>Discard</Button>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {state.services.map(s => (
                    <div key={s.id} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-3 bg-emerald-100 rounded-xl text-[var(--primary-color)] shrink-0">
                          <Activity className="w-6 h-6" />
                        </div>
                        <h5 className="font-black text-slate-900 leading-tight truncate">{s.title}</h5>
                      </div>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-2">"{s.description}"</p>
                      <div className="font-black text-lg text-[var(--primary-color)] mb-4">{s.price}</div>
                      <div className="flex gap-2">
                        <button onClick={() => setEditingService(s)} className="flex-1 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase hover:bg-[var(--primary-color)] hover:text-white transition-all">Edit</button>
                        <button onClick={() => { if(confirm("Remove clinical service?")) setState(p => ({ ...p, services: p.services.filter(x => x.id !== s.id) })) }} className="p-3 bg-white border border-slate-200 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                  {state.services.length === 0 && <div className="col-span-full p-24 text-center text-slate-300 font-bold uppercase tracking-widest">Medical catalog is empty</div>}
                </div>
              )}
            </div>
          )}

          {tab === 'testimonials' && (
            <div className="p-6 md:p-12">
              {editingTestimonial ? (
                <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="space-y-6 bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                     <div className="flex items-center gap-6 mb-4">
                        <img src={editingTestimonial.avatar} className="w-16 h-16 rounded-full border-2 border-[var(--primary-color)]" alt="" />
                        <div className="flex-1 space-y-1">
                          <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Patient Name</label>
                          <input className="w-full px-5 py-4 rounded-2xl bg-white ring-1 ring-slate-200 font-bold outline-none" value={editingTestimonial.name} onChange={e => setEditingTestimonial({...editingTestimonial, name: e.target.value})} />
                        </div>
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Context / Role</label>
                        <input className="w-full px-5 py-4 rounded-2xl bg-white ring-1 ring-slate-200 outline-none" placeholder="e.g. Regular Patient" value={editingTestimonial.role} onChange={e => setEditingTestimonial({...editingTestimonial, role: e.target.value})} />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-2">Review Content</label>
                        <textarea className="w-full px-5 py-4 rounded-2xl bg-white ring-1 ring-slate-200 italic text-slate-600 outline-none" rows={4} value={editingTestimonial.content} onChange={e => setEditingTestimonial({...editingTestimonial, content: e.target.value})} />
                     </div>
                  </div>
                  <div className="flex gap-4">
                    <Button onClick={() => {
                      const exists = state.testimonials.find(t => t.id === editingTestimonial.id);
                      setState(prev => ({ 
                        ...prev, 
                        testimonials: exists 
                          ? prev.testimonials.map(t => t.id === editingTestimonial.id ? editingTestimonial : t)
                          : [...prev.testimonials, editingTestimonial]
                      })); 
                      setEditingTestimonial(null); 
                    }} className="flex-1"><Save className="w-5 h-5" /> Add Review</Button>
                    <Button variant="outline" onClick={() => setEditingTestimonial(null)}>Discard</Button>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-6">
                  {state.testimonials.map(t => (
                    <div key={t.id} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4">
                        <img src={t.avatar} className="w-12 h-12 rounded-full border border-white shadow-sm" alt="" />
                        <div className="min-w-0">
                          <h5 className="font-black text-slate-900 truncate">{t.name}</h5>
                          <p className="text-[10px] text-slate-400 uppercase font-bold truncate">{t.role}</p>
                        </div>
                        <div className="ml-auto flex gap-0.5">
                          {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />)}
                        </div>
                      </div>
                      <p className="text-xs italic text-slate-600 leading-relaxed flex-1">"{t.content}"</p>
                      <div className="flex gap-2 border-t border-slate-100 pt-4">
                        <button onClick={() => setEditingTestimonial(t)} className="flex-1 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase hover:bg-[var(--primary-color)] hover:text-white transition-all">Edit Review</button>
                        <button onClick={() => { if(confirm("Discard patient review?")) setState(p => ({ ...p, testimonials: p.testimonials.filter(x => x.id !== t.id) })) }} className="p-2.5 bg-white border border-slate-200 rounded-xl text-red-400 hover:bg-red-500 hover:text-white transition-all"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                  {state.testimonials.length === 0 && <div className="col-span-full p-24 text-center text-slate-300 font-bold uppercase tracking-widest">No patient success stories yet</div>}
                </div>
              )}
            </div>
          )}

          {tab === 'design' && (
            <div className="p-6 md:p-12 grid lg:grid-cols-2 gap-12 md:gap-16">
              <div className="space-y-10">
                <div className="space-y-6">
                  <h4 className="font-black text-xl flex items-center gap-2 uppercase tracking-tighter"><Palette className="text-[var(--primary-color)]"/> Branding Palette</h4>
                  <div className="space-y-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-1">Practice Color</label>
                    <div className="flex items-center gap-4">
                      <input type="color" className="w-12 h-12 rounded-xl cursor-pointer border-none p-0 overflow-hidden bg-transparent shadow-sm" value={state.settings.primaryColor} onChange={e => setState(prev => ({ ...prev, settings: { ...prev.settings, primaryColor: e.target.value } }))} />
                      <input type="text" className="flex-1 px-4 py-3 rounded-xl bg-white ring-1 ring-slate-200 font-mono text-sm outline-none focus:ring-2 focus:ring-[var(--primary-color)]" value={state.settings.primaryColor} onChange={e => setState(prev => ({ ...prev, settings: { ...prev.settings, primaryColor: e.target.value } }))} />
                    </div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mt-4 ml-1">Clinical Typography</label>
                    <select className="w-full px-4 py-3 rounded-xl bg-white ring-1 ring-slate-200 font-bold text-sm outline-none" value={state.settings.fontFamily} onChange={e => setState(prev => ({ ...prev, settings: { ...prev.settings, fontFamily: e.target.value } }))}>
                      <option value="Inter">Inter (Global Clinical Standard)</option>
                      <option value="system-ui">Native UI Sans</option>
                      <option value="'Playfair Display'">Playfair (Luxury Care)</option>
                      <option value="'Roboto'">Roboto (Modern Wellness)</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-6">
                   <h4 className="font-black text-xl flex items-center gap-2 uppercase tracking-tighter"><Layers className="text-[var(--primary-color)]"/> Hero Interaction</h4>
                   <div className="space-y-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                     <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Main Heading</label>
                       <input className="w-full px-4 py-3 rounded-xl bg-white ring-1 ring-slate-200 outline-none" value={state.settings.hero.title} onChange={e => setState(p => ({...p, settings: {...p.settings, hero: {...p.settings.hero, title: e.target.value}}}))} />
                     </div>
                     <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Dynamic Highlight</label>
                       <input className="w-full px-4 py-3 rounded-xl bg-white ring-1 ring-slate-200 outline-none" value={state.settings.hero.highlight} onChange={e => setState(p => ({...p, settings: {...p.settings, hero: {...p.settings.hero, highlight: e.target.value}}}))} />
                     </div>
                     <div className="space-y-1">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Supporting Copy</label>
                       <textarea className="w-full px-4 py-3 rounded-xl bg-white ring-1 ring-slate-200 outline-none" rows={4} value={state.settings.hero.subtitle} onChange={e => setState(p => ({...p, settings: {...p.settings, hero: {...p.settings.hero, subtitle: e.target.value}}}))} />
                     </div>
                   </div>
                </div>
              </div>
              <div className="space-y-10">
                <div className="space-y-6">
                   <h4 className="font-black text-xl flex items-center gap-2 uppercase tracking-tighter"><GripVertical className="text-[var(--primary-color)]"/> Modular Layout</h4>
                   <p className="text-xs text-slate-400 ml-1">Reorder and toggle visibility of homepage modules.</p>
                   <div className="space-y-3">
                     {[...state.settings.sections].sort((a,b) => a.order - b.order).map(s => (
                       <div key={s.id} className="bg-slate-50 p-5 rounded-[1.5rem] flex items-center justify-between border border-slate-100 group hover:bg-white transition-colors">
                         <div className="flex items-center space-x-4">
                           <div className="flex flex-col space-y-1">
                             <button onClick={() => reorderSection(s.id, -1)} className="p-1 hover:bg-slate-100 rounded-md transition-colors"><ChevronRight className="w-3 h-3 -rotate-90 text-slate-400"/></button>
                             <button onClick={() => reorderSection(s.id, 1)} className="p-1 hover:bg-slate-100 rounded-md transition-colors"><ChevronRight className="w-3 h-3 rotate-90 text-slate-400"/></button>
                           </div>
                           <span className="font-black text-slate-700 text-sm tracking-tight">{s.title}</span>
                         </div>
                         <button onClick={() => toggleSection(s.id)} className={`p-3 rounded-xl transition-all ${s.enabled ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-400'}`}>
                           {s.enabled ? <Eye className="w-5 h-5"/> : <EyeOff className="w-5 h-5"/>}
                         </button>
                       </div>
                     ))}
                   </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <div className="p-6 md:p-12 space-y-10 max-w-xl">
               <div className="space-y-6">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Practice Identity</label>
                   <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" value={state.settings.name} onChange={e => setState(p => ({...p, settings: {...p.settings, name: e.target.value}}))} />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinical Contact Email</label>
                   <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" value={state.settings.email} onChange={e => setState(p => ({...p, settings: {...p.settings, email: e.target.value}}))} />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinical Contact Phone</label>
                   <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" value={state.settings.phone} onChange={e => setState(p => ({...p, settings: {...p.settings, phone: e.target.value}}))} />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Practice Location</label>
                   <textarea className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" rows={4} value={state.settings.address} onChange={e => setState(p => ({...p, settings: {...p.settings, address: e.target.value}}))} />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Formspree Endpoint ID</label>
                   <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" placeholder="e.g. xzdbkojz" value={state.settings.formspreeId} onChange={e => setState(p => ({...p, settings: {...p.settings, formspreeId: e.target.value}}))} />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">About Page Feature Image</label>
                   <input className="w-full px-5 py-4 rounded-2xl bg-slate-50 ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-[var(--primary-color)]" placeholder="Image URL" value={state.settings.aboutImage} onChange={e => setState(p => ({...p, settings: {...p.settings, aboutImage: e.target.value}}))} />
                 </div>
               </div>
               <div className="p-6 bg-emerald-50 rounded-[2rem] border border-emerald-100 flex items-start space-x-4">
                  <CheckCircle className="text-emerald-600 w-6 h-6 shrink-0 mt-1" />
                  <div className="space-y-1">
                    <h5 className="font-black text-emerald-900 leading-tight">Sync Status: Active</h5>
                    <p className="text-sm text-emerald-700 leading-relaxed">System state is encrypted and synced. Changes reflect across the public portal instantly.</p>
                  </div>
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
