
import React from 'react';
import { ArrowRight, Code2, Sparkles, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="pt-40 pb-20 relative">
      <div className="container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full text-indigo-400 text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          <span>v2.0 is now live: Enhanced Gemini Integration</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tighter leading-[1.1]">
          Build Websites in <br />
          <span className="gradient-text">Flow State.</span>
        </h1>
        
        <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
          The ultimate toolkit for the modern developer. Leverage the power of Gemini 
          to turn complex architectural decisions into instant results.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-200 transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/5 active:scale-95">
            Start Building <ArrowRight className="w-5 h-5" />
          </button>
          <button className="w-full sm:w-auto glass-card border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2 active:scale-95">
            View Live Examples
          </button>
        </div>

        {/* Floating Mockup Preview */}
        <div className="relative max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-indigo-500/30 blur-[120px] rounded-full" />
          <div className="relative glass-card rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <div className="bg-slate-900/80 p-3 border-b border-white/10 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="mx-auto bg-slate-800/50 px-4 py-1 rounded-md text-[10px] text-slate-500 font-mono">
                devai-workspace.io
              </div>
            </div>
            <div className="p-4 md:p-8 bg-slate-950 flex flex-col md:flex-row gap-6 text-left">
              <div className="w-full md:w-1/3 space-y-4">
                <div className="h-8 bg-slate-900 rounded-lg w-3/4 animate-pulse" />
                <div className="h-4 bg-slate-900 rounded-lg w-full animate-pulse" />
                <div className="h-4 bg-slate-900 rounded-lg w-5/6 animate-pulse" />
                <div className="pt-4 flex gap-2">
                  <div className="h-10 w-24 bg-indigo-600/30 rounded-full" />
                  <div className="h-10 w-10 bg-slate-900 rounded-full" />
                </div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-32 bg-slate-900/50 border border-white/5 rounded-xl p-4 flex flex-col justify-end">
                    <div className="h-2 w-1/2 bg-slate-800 rounded mb-2" />
                    <div className="h-2 w-full bg-slate-800 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
