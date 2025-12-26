
import React from 'react';
import Hero from '../components/Hero.tsx';
import Features from '../components/Features.tsx';
import Pricing from '../components/Pricing.tsx';
import Testimonials from '../components/Testimonials.tsx';
import { ChevronRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="space-y-0">
      <Hero />
      
      {/* Mini CTA section */}
      <section className="py-20 bg-indigo-600 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center relative z-10">
          <div className="mb-8 md:mb-0">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">The future of fitness is personal.</h2>
            <p className="text-indigo-100 text-lg opacity-80">Join 50,000+ elite athletes tracking their progress today.</p>
          </div>
          <Link 
            to="/contact" 
            className="bg-white text-indigo-600 px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center group shadow-xl hover:shadow-2xl transition-all active:scale-95"
          >
            Start Free Trial
            <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </section>

      <div className="bg-slate-50 dark:bg-slate-950">
        <Features />
      </div>

      {/* Testimonials Preview */}
      <Testimonials />

      {/* Bottom CTA */}
      <section className="py-32 text-center bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-indigo-600 font-black tracking-widest uppercase text-xs">Ready to begin?</span>
          <h2 className="text-5xl md:text-7xl font-black mt-6 mb-12 tracking-tight">Level up your <br/><span className="gradient-text">performance</span> today.</h2>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link to="/contact" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-12 py-5 rounded-2xl font-bold text-lg shadow-2xl active:scale-95 transition-all">
              Join Now
            </Link>
            <Link to="/features" className="w-full sm:w-auto px-12 py-5 rounded-2xl font-bold text-lg text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition-all">
              Explore Tech
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
