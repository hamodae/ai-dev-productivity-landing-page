
import React, { useState } from 'react';
import { Send, Sparkles, Wand2, Terminal } from 'lucide-react';
import { getPromptAdvice } from '../services/gemini';

const LiveDemo: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTest = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    const result = await getPromptAdvice(prompt);
    setResponse(result);
    setLoading(false);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-12 items-center">
      <div className="flex-1 w-full">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="text-indigo-400 w-5 h-5" />
          <span className="uppercase tracking-widest text-xs font-bold text-indigo-400">Experience the Power</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          Optimize Your <br />
          <span className="gradient-text">AI Interaction</span>
        </h2>
        <p className="text-slate-400 text-lg mb-8 max-w-xl">
          Try our Prompt Optimizer. Enter a simple request, and our system 
          will use Gemini to show you how to structure it for professional-grade code generation.
        </p>
        
        <div className="space-y-4">
          <div className="relative">
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'Make me a header component with a search bar'"
              className="w-full bg-slate-900 border border-white/10 rounded-2xl p-6 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[120px]"
            />
            <button 
              onClick={handleTest}
              disabled={loading || !prompt.trim()}
              className="absolute bottom-4 right-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-xl font-bold transition-all flex items-center gap-2"
            >
              {loading ? 'Analyzing...' : <>Optimize <Wand2 className="w-4 h-4" /></>}
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full">
        <div className="glass-card rounded-3xl overflow-hidden border border-white/10 shadow-2xl min-h-[400px] flex flex-col">
          <div className="bg-slate-900/50 px-6 py-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-mono text-slate-300">gemini-3-flash-output</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-slate-700" />
              <div className="w-2 h-2 rounded-full bg-slate-700" />
            </div>
          </div>
          <div className="p-8 flex-1 flex flex-col justify-center">
            {response ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <p className="text-slate-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                  {response}
                </p>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-900 rounded-2xl mx-auto mb-4 flex items-center justify-center border border-white/5">
                  <Wand2 className="text-slate-700 w-8 h-8" />
                </div>
                <p className="text-slate-600 font-medium">Input a prompt to see the magic</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveDemo;
