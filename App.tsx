
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductivityChart from './components/ProductivityChart';
import LiveDemo from './components/LiveDemo';
import Footer from './components/Footer';
import CTA from './components/CTA';

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative selection:bg-indigo-500/30">
      <div className="blob top-[-100px] left-[-100px]" />
      <div className="blob bottom-[-100px] right-[-100px]" />
      
      <Header />
      
      <main>
        <Hero />
        
        <section id="features" className="py-24 container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
              The New Era of <span className="gradient-text">Development</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Unlock unprecedented productivity gains by integrating AI at every stage 
              of your software development lifecycle.
            </p>
          </div>
          <Features />
        </section>

        <section id="demo" className="py-24 bg-slate-900/40 border-y border-white/5">
          <div className="container mx-auto px-6">
            <LiveDemo />
          </div>
        </section>

        <section className="py-24 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
                Quantifiable <br />
                <span className="gradient-text">Performance Leap</span>
              </h2>
              <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                Development teams using AI see an average reduction of 40% in boilerplate 
                coding time and 60% faster debugging cycles. Our analytics prove that 
                AI isn't just a gimmick—it's your new competitive edge.
              </p>
              <ul className="space-y-4">
                {[
                  "Accelerated prototyping & MVP launches",
                  "Automated unit test generation",
                  "Intelligent code refactoring",
                  "Instant documentation synthesis"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <div className="h-2 w-2 rounded-full bg-indigo-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <ProductivityChart />
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </div>
  );
};

export default App;
