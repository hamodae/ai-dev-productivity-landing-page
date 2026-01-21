
import React, { useState, useEffect } from 'react';
import { Cpu, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? 'bg-slate-950/80 backdrop-blur-md py-4 border-white/10' : 'bg-transparent py-6 border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-500 p-2 rounded-lg">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">DevAI</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#demo" className="hover:text-white transition-colors">Live Demo</a>
          <a href="#" className="hover:text-white transition-colors">Case Studies</a>
          <a href="#" className="hover:text-white transition-colors">Documentation</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium hover:text-white transition-colors">Sign In</button>
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20 active:scale-95">
            Get Started Free
          </button>
        </div>

        <button 
          className="md:hidden text-slate-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900 border-b border-white/10 p-6 flex flex-col gap-4">
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 py-2">Features</a>
          <a href="#demo" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 py-2">Live Demo</a>
          <a href="#" className="text-slate-300 py-2">Case Studies</a>
          <button className="bg-indigo-600 text-white w-full py-3 rounded-xl font-semibold mt-4">Get Started Free</button>
        </div>
      )}
    </header>
  );
};

export default Header;
