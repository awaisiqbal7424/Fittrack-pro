
import React from 'react';
import { FEATURES } from '../config';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-indigo-600 dark:text-indigo-400 font-bold tracking-[0.2em] uppercase text-xs mb-4">The Tech Stack</h2>
          <p className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-8">Data-driven dominance.</p>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-3xl mx-auto font-medium">
            We've combined hardware engineering with large language models to create a fitness ecosystem that thinks as fast as you move.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature) => (
            <div 
              key={feature.id} 
              className="glass-card p-10 rounded-[32px] hover:border-indigo-500/50 transition-all duration-500 hover:-translate-y-4 group relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors"></div>
              
              <div className="bg-indigo-600/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:scale-110 transition-all duration-500 shadow-inner">
                <div className="text-indigo-600 dark:text-indigo-400 group-hover:text-white transition-colors">
                    {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm font-medium">
                {feature.description}
              </p>
              
              <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <a href="#" className="text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-widest flex items-center hover:text-indigo-300">
                    Learn more
                    <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
