'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast } = useApp();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
    danger: <XCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-cyan-400 shrink-0" />
  };

  const borders = {
    success: 'border-emerald-500/40 bg-slate-900/95 text-emerald-200',
    warning: 'border-amber-500/40 bg-slate-900/95 text-amber-200',
    danger: 'border-rose-500/40 bg-slate-900/95 text-rose-200',
    info: 'border-cyan-500/40 bg-slate-900/95 text-cyan-200'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm animate-slideUp">
      <div className={`p-4 rounded-xl border shadow-2xl backdrop-blur-md flex items-start gap-3 ${borders[toast.type]}`}>
        {icons[toast.type]}
        <div className="flex-1">
          <h4 className="text-sm font-bold text-white">{toast.title}</h4>
          <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{toast.message}</p>
        </div>
      </div>
    </div>
  );
};
