
import React from 'react';
import Pricing from '../components/Pricing.tsx';
import { Shield, Headphones, Zap } from 'lucide-react';

const PricingPage: React.FC = () => {
  return (
    <div className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Simple Pricing. <br/><span className="gradient-text">No Secrets.</span></h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          Start for free, upgrade when you're ready to dominate. All plans include our core biometric engine.
        </p>
      </div>

      <Pricing />

      {/* Guarantees */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-100 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-indigo-500" />
            </div>
            <h4 className="font-black text-xl mb-2">Secure Billing</h4>
            <p className="text-slate-500">Bank-level encryption for all payments.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-100 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6">
              <Headphones className="w-8 h-8 text-indigo-500" />
            </div>
            <h4 className="font-black text-xl mb-2">24/7 Support</h4>
            <p className="text-slate-500">Human experts available around the clock.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-100 dark:bg-white/5 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-8 h-8 text-indigo-500" />
            </div>
            <h4 className="font-black text-xl mb-2">Cancel Anytime</h4>
            <p className="text-slate-500">No contracts, no hidden fees, just fitness.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
