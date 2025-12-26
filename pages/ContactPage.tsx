
import React from 'react';
import Contact from '../components/Contact.tsx';
import { MapPin, Mail, Phone } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">Start Your <span className="gradient-text">Journey.</span></h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
          Whether you're an individual athlete or a team coach, we're ready to help you scale your performance.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="glass-card p-10 rounded-[32px] text-center">
            <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MapPin className="w-6 h-6 text-indigo-500" />
            </div>
            <h4 className="font-black text-xl mb-2">Visit Us</h4>
            <p className="text-slate-500">123 Performance Way<br/>San Francisco, CA 94103</p>
          </div>
          <div className="glass-card p-10 rounded-[32px] text-center">
            <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Mail className="w-6 h-6 text-indigo-500" />
            </div>
            <h4 className="font-black text-xl mb-2">Email Us</h4>
            <p className="text-slate-500">hello@fittrack.pro<br/>support@fittrack.pro</p>
          </div>
          <div className="glass-card p-10 rounded-[32px] text-center">
            <div className="w-14 h-14 bg-indigo-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Phone className="w-6 h-6 text-indigo-500" />
            </div>
            <h4 className="font-black text-xl mb-2">Call Us</h4>
            <p className="text-slate-500">+1 (555) 123-4567<br/>Mon-Fri, 9am - 6pm PST</p>
          </div>
        </div>
      </div>

      <Contact />
    </div>
  );
};

export default ContactPage;
