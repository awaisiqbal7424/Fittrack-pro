
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, PlayCircle, X } from 'lucide-react';

const Hero: React.FC = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-indigo-600/10 dark:bg-indigo-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute top-40 -right-20 w-[600px] h-[600px] bg-purple-600/5 dark:bg-purple-600/10 rounded-full blur-[120px] -z-10 animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <div className="inline-flex items-center space-x-2 bg-indigo-500/5 dark:bg-indigo-500/10 border border-indigo-500/10 dark:border-indigo-500/20 px-4 py-1.5 rounded-full text-indigo-600 dark:text-indigo-300 text-xs font-bold tracking-widest uppercase mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Next Gen Biometrics is here
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1] text-slate-900 dark:text-white animate-in fade-in slide-in-from-bottom-8 duration-700">
          Unlock Your <br />
          <span className="gradient-text">Elite Potential.</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-slate-600 dark:text-slate-400 text-lg md:text-2xl mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000">
          Hyper-precise tracking meets algorithmic performance optimization. FitTrack Pro monitors your physiology in real-time to deliver world-class training intelligence.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 animate-in fade-in slide-in-from-bottom-16 duration-1000">
          <Link 
            to="/contact" 
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center space-x-2 shadow-2xl shadow-indigo-500/30 group active:scale-95 glow-shadow"
          >
            <span>Start Training Free</span>
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button 
            onClick={() => setShowVideo(true)}
            className="w-full sm:w-auto bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-900 dark:text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all border border-black/5 dark:border-white/10 flex items-center justify-center space-x-2 active:scale-95"
          >
            <PlayCircle className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
            <span>Watch Demo</span>
          </button>
        </div>

        {/* Mockup Preview */}
        <div className="mt-20 relative max-w-6xl mx-auto group">
          <div className="absolute inset-0 bg-indigo-500/10 dark:bg-indigo-500/15 blur-[120px] -z-10 rounded-[100px] group-hover:bg-indigo-500/20 transition-all duration-700"></div>
          <div className="glass-card rounded-[40px] p-2 md:p-4 shadow-3xl transform group-hover:scale-[1.01] transition-transform duration-700">
            <div className="bg-slate-200 dark:bg-slate-900 rounded-[32px] overflow-hidden border border-black/5 dark:border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1600" 
                alt="App Dashboard Preview" 
                className="w-full h-[400px] md:h-[650px] object-cover opacity-90 dark:opacity-80 group-hover:opacity-100 transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-950 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="relative w-full max-w-5xl aspect-video glass-card p-2 rounded-3xl animate-in zoom-in-95 duration-500">
            <button 
              onClick={() => setShowVideo(false)}
              className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <iframe 
              className="w-full h-full rounded-2xl" 
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
              title="FitTrack Pro Demo"
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
