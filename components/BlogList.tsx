
import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const BlogList = () => {
  const { state } = useApp();
  const publishedPosts = state.posts.filter(p => p.status === 'published');
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-[var(--primary-color)] font-bold uppercase tracking-widest text-sm">Health Education</h2>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">Latest <span className="text-[var(--primary-color)]">Insights</span></h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto px-4">Stay informed with expert advice, medical breakthroughs, and wellness tips from our clinical team.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {publishedPosts.map(post => (
          <div key={post.id} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-300 group flex flex-col">
            <div className="relative overflow-hidden aspect-video">
              <img src={post.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={post.title} />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-black uppercase text-[var(--primary-color)]">
                {post.category}
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <div className="flex items-center space-x-2 text-xs text-slate-400 font-bold mb-4">
                <Calendar className="w-3 h-3" />
                <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-[var(--primary-color)] transition-colors line-clamp-2">{post.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6 flex-1">{post.excerpt}</p>
              <div className="pt-6 border-t border-slate-50">
                <button className="flex items-center text-[var(--primary-color)] font-bold text-sm group/btn">
                  Read Full Article <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {publishedPosts.length === 0 && <div className="col-span-full p-20 text-center text-slate-300 font-bold italic">No articles published yet.</div>}
      </div>
    </div>
  );
};
