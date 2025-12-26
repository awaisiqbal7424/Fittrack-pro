
import React from 'react';
import FAQ from '../components/FAQ.tsx';
import { Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQPage: React.FC = () => {
  return (
    <div className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Got <span className="gradient-text">Questions?</span></h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          Everything you need to know about FitTrack Pro, our algorithms, and how to get the most out of your training.
        </p>
      </div>

      <FAQ />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="glass-card rounded-[32px] p-10 text-center">
           <h3 className="text-2xl font-black mb-4">Still need help?</h3>
           <p className="text-slate-500 mb-8">Can't find the answer you're looking for? Our team is here to help you 24/7.</p>
           <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a href="mailto:support@fittrack.pro" className="flex items-center space-x-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-500 transition-all">
                <Mail className="w-5 h-5" />
                <span>Email Support</span>
              </a>
              <Link to="/contact" className="flex items-center space-x-2 bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 px-8 py-4 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-white/10 transition-all">
                <MessageCircle className="w-5 h-5" />
                <span>Contact Form</span>
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
