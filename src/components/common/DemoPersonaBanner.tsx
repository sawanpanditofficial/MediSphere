'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { useRouter, usePathname } from 'next/navigation';
import { ShieldCheck, User, Stethoscope, AlertTriangle, Globe, Sparkles } from 'lucide-react';
import { LanguageCode } from '@/types';

export const DemoPersonaBanner: React.FC = () => {
  const { role, setRole, language, setLanguage, setIsQRModalOpen, setQrModalMode } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  const handleRoleChange = (newRole: 'patient' | 'doctor' | 'admin' | 'emergency_responder') => {
    setRole(newRole);
    if (newRole === 'patient') {
      router.push('/patient/dashboard');
    } else if (newRole === 'doctor') {
      router.push('/doctor/dashboard');
    } else if (newRole === 'admin') {
      router.push('/admin/dashboard');
    } else if (newRole === 'emergency_responder') {
      router.push('/emergency/HP-2026-984210');
    }
  };

  const handleOpenEmergencyQR = () => {
    setQrModalMode('emergency');
    setIsQRModalOpen(true);
  };

  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border-b border-cyan-500/20 text-xs py-2 px-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Hackathon Demo Tag */}
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 bg-cyan-500/20 text-cyan-300 font-semibold px-2 py-0.5 rounded-full border border-cyan-500/30">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            HACKATHON DEMO MODE
          </span>
          <span className="text-slate-400 hidden sm:inline">
            Active: <strong className="text-slate-200 capitalize">{role.replace('_', ' ')}</strong>
          </span>
        </div>

        {/* Center: Switch Personas */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
          <span className="text-slate-400 mr-1 hidden md:inline font-medium">Switch View:</span>
          
          <button
            onClick={() => handleRoleChange('patient')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
              role === 'patient' && pathname.startsWith('/patient')
                ? 'bg-cyan-500 text-slate-950 font-bold shadow-sm shadow-cyan-500/30'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Patient (Sawan)</span>
          </button>

          <button
            onClick={() => handleRoleChange('doctor')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
              role === 'doctor' && pathname.startsWith('/doctor')
                ? 'bg-blue-500 text-white font-bold shadow-sm shadow-blue-500/30'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
            }`}
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Doctor (Dr. Sharma)</span>
          </button>

          <button
            onClick={() => handleRoleChange('admin')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
              role === 'admin' && pathname.startsWith('/admin')
                ? 'bg-purple-600 text-white font-bold shadow-sm shadow-purple-500/30'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Hospital Admin</span>
          </button>

          <button
            onClick={() => handleRoleChange('emergency_responder')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-all ${
              pathname.startsWith('/emergency')
                ? 'bg-red-600 text-white font-bold animate-pulse-fast'
                : 'bg-red-950/80 text-red-300 hover:bg-red-900 border border-red-800'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            <span>🚨 Emergency QR</span>
          </button>
        </div>

        {/* Right: Quick QR trigger & Language Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenEmergencyQR}
            className="text-amber-300 hover:text-amber-200 bg-amber-950/40 border border-amber-600/40 px-2 py-0.5 rounded font-medium transition-colors hidden lg:flex items-center gap-1"
          >
            <span>Show Health QR</span>
          </button>

          <div className="flex items-center gap-1 bg-slate-800/80 border border-slate-700 px-1.5 py-0.5 rounded">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer text-xs"
              aria-label="Language selector"
            >
              <option value="en" className="bg-slate-900 text-white">EN (English)</option>
              <option value="hi" className="bg-slate-900 text-white">HI (हिंदी)</option>
              <option value="ne" className="bg-slate-900 text-white">NE (नेपाली)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
