
import React from 'react';
import { FEATURES } from '../config';
import { ShieldCheck, Cpu, Zap } from 'lucide-react';

const FeaturesPage: React.FC = () => {
  return (
    <div className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Engineered for <br/><span className="gradient-text">Perfection.</span></h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          We've built FitTrack Pro from the ground up to provide the most accurate, real-time physiological data available to the public.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        {FEATURES.map((feature) => (
          <div key={feature.id} className="glass-card p-12 rounded-[40px] relative overflow-hidden group hover:border-indigo-500/50 transition-all duration-500">
             <div className="bg-indigo-600/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
                {feature.icon}
             </div>
             <h2 className="text-3xl font-black mb-6 tracking-tight text-slate-900 dark:text-white">{feature.title}</h2>
             <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                {feature.description}
             </p>
             <ul className="space-y-4">
                {['99.9% Uptime', 'Military-grade encryption', 'Cross-platform sync'].map(item => (
                  <li key={item} className="flex items-center space-x-3 text-sm font-bold text-slate-500 uppercase tracking-wider">
                    <ShieldCheck className="w-5 h-5 text-indigo-500" />
                    <span>{item}</span>
                  </li>
                ))}
             </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="md:col-span-2 bg-slate-900 rounded-[40px] p-12 text-white overflow-hidden relative">
              <div className="absolute -bottom-10 -right-10 opacity-20 transform rotate-12">
                 <Cpu className="w-80 h-80" />
              </div>
              <h3 className="text-4xl font-black mb-6">Real-time <br/>V3 Architecture</h3>
              <p className="text-slate-400 text-lg max-w-md">Our cloud-native infrastructure processes millions of data points per second with sub-50ms latency globally.</p>
           </div>
           <div className="bg-indigo-600 rounded-[40px] p-12 text-white flex flex-col justify-between">
              <Zap className="w-12 h-12 mb-8" />
              <div>
                <h3 className="text-2xl font-black mb-2">Instant Sync</h3>
                <p className="text-indigo-100 opacity-80">Zero delay between your device and the dashboard.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesPage;
