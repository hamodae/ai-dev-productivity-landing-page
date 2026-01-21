
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

const data = [
  { name: 'Architecture', manual: 8, ai: 3 },
  { name: 'Boilerplate', manual: 12, ai: 2 },
  { name: 'Unit Tests', manual: 10, ai: 1 },
  { name: 'Refactoring', manual: 15, ai: 5 },
  { name: 'Debugging', manual: 18, ai: 6 },
];

const ProductivityChart: React.FC = () => {
  return (
    <div className="glass-card p-8 rounded-3xl border border-white/10 shadow-2xl h-[400px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="font-bold text-lg">Hours Spent per Phase</h4>
          <p className="text-slate-500 text-xs uppercase tracking-widest font-bold">Internal Benchmark Data</p>
        </div>
        <div className="flex gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-slate-700" />
            <span className="text-slate-400">Traditional</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-indigo-500" />
            <span className="text-slate-400">With DevAI</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 40 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 12 }} 
          />
          <Tooltip 
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              borderColor: 'rgba(255,255,255,0.1)', 
              borderRadius: '12px',
              color: '#fff'
            }}
          />
          <Bar dataKey="manual" fill="#334155" radius={[4, 4, 0, 0]} barSize={24} />
          <Bar dataKey="ai" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductivityChart;
