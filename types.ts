
import React from 'react';

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface ChartDataPoint {
  name: string;
  manual: number;
  ai: number;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}