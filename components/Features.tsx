
import React from 'react';
import { BrainCircuit, Code, Eye, Layers, ShieldCheck, Zap } from 'lucide-react';

const featureList = [
  {
    title: "Instant Code Generation",
    description: "Describe your component in plain English and get pixel-perfect React code using Tailwind CSS instantly.",
    icon: <Code className="w-6 h-6 text-indigo-400" />,
  },
  {
    title: "AI-Powered Debugging",
    description: "Paste your stack trace and let Gemini pinpoint the exact line and logic error with a proposed fix.",
    icon: <Zap className="w-6 h-6 text-yellow-400" />,
  },
  {
    title: "Architecture Design",
    description: "Plan complex system architectures and data schemas with AI that understands scalability best practices.",
    icon: <Layers className="w-6 h-6 text-purple-400" />,
  },
  {
    title: "Intelligent Refactoring",
    description: "Modernize legacy codebases. Upgrade to the latest React patterns or migrate libraries effortlessly.",
    icon: <BrainCircuit className="w-6 h-6 text-blue-400" />,
  },
  {
    title: "Visual Prototyping",
    description: "Upload a screenshot or hand-drawn sketch and watch it transform into a functional frontend component.",
    icon: <Eye className="w-6 h-6 text-cyan-400" />,
  },
  {
    title: "Security Auditing",
    description: "Real-time scanning for vulnerabilities, OWASP compliance, and sensitive data leaks in your source code.",
    icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
  },
];

const Features: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {featureList.map((f, i) => (
        <div 
          key={i} 
          className="glass-card p-8 rounded-3xl hover:border-indigo-500/50 transition-all group"
        >
          <div className="bg-slate-900/50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform">
            {f.icon}
          </div>
          <h3 className="text-xl font-bold mb-3">{f.title}</h3>
          <p className="text-slate-400 leading-relaxed text-sm">
            {f.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Features;
