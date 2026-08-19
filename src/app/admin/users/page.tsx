'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Users, QrCode, ShieldCheck, Search, AlertCircle } from 'lucide-react';

export default function AdminUsersPage() {
  const { patient } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Users className="w-7 h-7 text-purple-600" />
            <span>Citizen Health ID & Patient Registry</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Monitor registered citizen Health IDs, active consent settings, and emergency profile readiness.
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search citizen or Health ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-purple-500 shadow-xs"
          />
        </div>
      </div>

      <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-slate-900 text-sm">{patient.name}</h4>
              <span className="font-mono text-sky-700 font-bold bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                {patient.healthId}
              </span>
            </div>
            <p className="text-slate-500 mt-1">
              {patient.phone} • {patient.email} • Blood Group: <strong className="text-slate-700">{patient.bloodGroup}</strong>
            </p>
            <p className="text-slate-500 mt-0.5">
              Primary Doctor: {patient.primaryDoctor.name} ({patient.primaryDoctor.hospital})
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <span className="text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 text-xs">
              ● Active Passport
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
