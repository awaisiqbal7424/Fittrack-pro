
import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING } from '../config';

const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-slate-50 dark:bg-slate-900/30 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-indigo-600 dark:text-indigo-400 font-bold tracking-[0.2em] uppercase text-xs mb-4">Investment Plans</h2>
          <p className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-8">Performance tiers for all.</p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`text-sm font-semibold transition-colors ${!isYearly ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-8 bg-slate-200 dark:bg-slate-800 rounded-full relative p-1 transition-all"
            >
              <div className={`w-6 h-6 bg-indigo-600 rounded-full shadow-lg transition-transform duration-300 ${isYearly ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
            <span className={`text-sm font-semibold transition-colors ${isYearly ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
              Yearly <span className="ml-1 text-emerald-600 dark:text-emerald-400 text-xs font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-stretch py-10">
          {PRICING.map((tier) => (
            <div 
              key={tier.name}
              className={`relative rounded-[40px] p-10 flex flex-col transition-all duration-500 ease-out 
                ${tier.isPopular 
                  ? 'bg-indigo-600 shadow-[0_20px_60px_-15px_rgba(99,102,241,0.4)] scale-105 z-10 hover:scale-[1.08] hover:shadow-[0_35px_80px_-10px_rgba(99,102,241,0.6)]' 
                  : 'glass-card hover:scale-[1.03] hover:-translate-y-4 hover:shadow-[0_30px_60px_-15px_rgba(99,102,241,0.2)] dark:hover:shadow-[0_30px_60px_-15px_rgba(99,102,241,0.4)] hover:border-indigo-500/30'
                }`}
            >
              {tier.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-indigo-600 px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                  Most Preferred
                </div>
              )}
              
              <div className="mb-10 text-center lg:text-left">
                <h3 className={`text-2xl font-black mb-2 ${tier.isPopular ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}>{tier.name}</h3>
                <p className={`text-sm leading-relaxed ${tier.isPopular ? 'text-indigo-100' : 'text-slate-600 dark:text-slate-400'}`}>{tier.description}</p>
              </div>

              <div className="mb-10 text-center lg:text-left">
                <div className="flex items-baseline justify-center lg:justify-start">
                  <span className={`text-6xl font-black ${tier.isPopular ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{isYearly ? tier.price.yearly : tier.price.monthly}</span>
                  <span className={`text-lg font-bold ml-2 ${tier.isPopular ? 'text-indigo-200' : 'text-slate-500'}`}>/mo</span>
                </div>
                {isYearly && tier.price.yearly !== '$0' && (
                    <p className="text-emerald-600 dark:text-emerald-400 text-xs font-bold mt-2">Billed annually</p>
                )}
              </div>

              <ul className="space-y-5 mb-12 flex-grow">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center space-x-4">
                    <div className={`flex-shrink-0 p-1 rounded-full ${tier.isPopular ? 'bg-indigo-400/30' : 'bg-indigo-600/10'}`}>
                      <Check className={`w-4 h-4 ${tier.isPopular ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'}`} />
                    </div>
                    <span className={`text-sm font-medium ${tier.isPopular ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-5 rounded-2xl font-black text-sm tracking-widest uppercase transition-all active:scale-95 shadow-lg ${tier.isPopular ? 'bg-white text-indigo-600 hover:bg-slate-100' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}>
                Unlock Trial
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
