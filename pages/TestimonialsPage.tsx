
import React from 'react';
import Testimonials from '../components/Testimonials.tsx';

const TestimonialsPage: React.FC = () => {
  return (
    <div className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Join the <br/><span className="gradient-text">Elite.</span></h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          From Olympic gold medalists to weekend warriors, our community is built on a shared passion for data-driven progress.
        </p>
      </div>

      <Testimonials />

      {/* Success Metrics */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="bg-indigo-600 rounded-[40px] p-12 md:p-20 grid grid-cols-2 md:grid-cols-4 gap-12 text-center text-white">
           <div>
              <div className="text-5xl font-black mb-2">500k+</div>
              <div className="text-indigo-200 uppercase tracking-widest text-xs font-bold">Active Users</div>
           </div>
           <div>
              <div className="text-5xl font-black mb-2">12M+</div>
              <div className="text-indigo-200 uppercase tracking-widest text-xs font-bold">Workouts Logged</div>
           </div>
           <div>
              <div className="text-5xl font-black mb-2">99%</div>
              <div className="text-indigo-200 uppercase tracking-widest text-xs font-bold">Satisfaction</div>
           </div>
           <div>
              <div className="text-5xl font-black mb-2">4.9/5</div>
              <div className="text-indigo-200 uppercase tracking-widest text-xs font-bold">App Store Rating</div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsPage;
