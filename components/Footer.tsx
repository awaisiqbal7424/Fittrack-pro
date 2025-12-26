
import React from 'react';
import { Activity, Instagram, Twitter, Github, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 pt-20 pb-10 border-t border-black/5 dark:border-white/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">FitTrack Pro</span>
            </div>
            <p className="text-slate-600 dark:text-slate-500 leading-relaxed mb-8">
              Empowering the next generation of athletes with precision tracking and elite AI guidance.
            </p>
            <div className="flex space-x-4">
              {[Twitter, Instagram, Github, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-500 hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6">Product</h4>
            <ul className="space-y-4">
              {['Features', 'Integrations', 'Pricing', 'API Docs', 'Changelog'].map((item) => (
                <li key={item}><a href="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Blog', 'Newsroom', 'Sustainability'].map((item) => (
                <li key={item}><a href="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-slate-900 dark:text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              {['Help Center', 'Safety Center', 'Community Guidelines', 'Privacy Policy', 'Cookie Policy'].map((item) => (
                <li key={item}><a href="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-white transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-black/5 dark:border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© 2024 FitTrack Pro. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
