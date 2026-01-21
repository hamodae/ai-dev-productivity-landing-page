
import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 container mx-auto px-6">
      <div className="relative overflow-hidden bg-indigo-600 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl shadow-indigo-500/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">
            Ready to Build at <br />
            the Speed of Thought?
          </h2>
          <p className="text-indigo-100 text-lg md:text-xl mb-12 leading-relaxed opacity-90">
            Join 20,000+ engineers who have already optimized their workflow with our Gemini-powered suite. Free for individuals, powerful for teams.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-white text-indigo-600 px-10 py-5 rounded-full font-bold text-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-xl">
              Get Started Free <ArrowRight className="w-6 h-6" />
            </button>
            <button className="w-full sm:w-auto bg-transparent text-white border-2 border-white/30 px-10 py-5 rounded-full font-bold text-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 active:scale-95">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
