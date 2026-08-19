'use client';

import React from 'react';
import { TrendingUp, Activity, Sparkles, AlertTriangle } from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

export default function AdminAnalyticsPage() {
  const data = [
    { month: 'Apr', consultations: 120, safetyCatches: 42, emergencyScans: 15 },
    { month: 'May', consultations: 210, safetyCatches: 85, emergencyScans: 28 },
    { month: 'Jun', consultations: 340, safetyCatches: 130, emergencyScans: 40 },
    { month: 'Jul', consultations: 480, safetyCatches: 190, emergencyScans: 52 },
    { month: 'Aug', consultations: 620, safetyCatches: 235, emergencyScans: 68 },
  ];

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
          <TrendingUp className="w-7 h-7 text-purple-600" />
          <span>Platform & AI Clinical Safety Analytics</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Longitudinal metrics for clinical consultations, drug safety interventions, and emergency scans.
        </p>
      </div>

      <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
        <h3 className="font-bold text-base text-slate-900">Monthly Consultations vs Safety Interventions</h3>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '12px', fontSize: '12px', color: '#0f172a' }} />
              <Bar dataKey="consultations" name="Consultations" fill="#0284c7" radius={[6, 6, 0, 0]} />
              <Bar dataKey="safetyCatches" name="Safety Interventions" fill="#ef4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
