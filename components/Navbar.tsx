
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Activity, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', to: '/features' },
    { name: 'Pricing', to: '/pricing' },
    { name: 'Testimonials', to: '/testimonials' },
    { name: 'FAQ', to: '/faq' },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-[100] flex justify-center pt-6 px-4 md:px-8">
      <nav 
        className={`w-full max-w-7xl transition-all duration-500 ease-in-out border relative overflow-visible ${
          scrolled 
          ? 'bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl py-3 px-6 rounded-full shadow-2xl border-black/5 dark:border-white/10' 
          : 'bg-white/20 dark:bg-slate-900/20 backdrop-blur-md py-4 px-8 rounded-[2rem] border-black/5 dark:border-white/10'
        }`}
      >
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-600/20 group-hover:scale-110 transition-transform">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center">
                FITTRACK <span className="text-indigo-500 ml-1 hidden sm:inline">PRO</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors cursor-pointer font-bold text-[10px] uppercase tracking-[0.2em] relative group ${
                  location.pathname === link.to ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-indigo-500 transition-all ${location.pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            ))}

            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-slate-500 dark:text-slate-400 hover:text-indigo-500"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <Link to="/contact" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/20 active:scale-95 glow-shadow">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
             <button 
              onClick={toggleTheme}
              className="p-2 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-slate-500 dark:text-slate-400"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors p-2 bg-black/5 dark:bg-white/5 rounded-full border border-black/5 dark:border-white/10"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        <div 
          className={`md:hidden absolute top-full left-0 w-full mt-4 bg-white/95 dark:bg-slate-950/95 backdrop-blur-2xl transition-all duration-500 ease-in-out border border-black/5 dark:border-white/10 rounded-[2rem] overflow-hidden ${
            isOpen ? 'max-h-[500px] py-10 opacity-100 shadow-3xl translate-y-0' : 'max-h-0 py-0 opacity-0 pointer-events-none -translate-y-4'
          }`}
        >
          <div className="flex flex-col space-y-8 px-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-black uppercase tracking-widest ${
                  location.pathname === link.to ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-4 rounded-full font-black text-sm uppercase tracking-[0.2em] transition-all w-full text-center shadow-2xl">
              Get Started
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
