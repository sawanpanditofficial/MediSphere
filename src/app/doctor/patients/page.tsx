'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Users, Search, QrCode, ArrowRight, Activity, AlertTriangle, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function PatientsListPage() {
  const { patient } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
            <Users className="w-7 h-7 text-cyan-400" />
            <span>Patient Registry & Health ID Lookup</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Access authorized patient longitudinal health records via Health ID or QR code token.
          </p>
        </div>

        <Link
          href="/doctor/scan"
          className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md self-start sm:self-auto"
        >
          <QrCode className="w-4 h-4" />
          <span>Scan Patient QR</span>
        </Link>
      </div>

      {/* Search Input */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search patient name, Health ID (HP-2026-984210), phone number..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-medium text-xs sm:text-sm focus:outline-none focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Patient Record Card */}
      <div className="space-y-4">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-black text-slate-950 text-xl">
              SP
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-white">{patient.name}</h3>
                <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800 font-bold">
                  {patient.healthId}
                </span>
                <span className="text-[10px] bg-red-950 text-red-300 px-2 py-0.5 rounded border border-red-800 font-bold uppercase">
                  Penicillin Allergy
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {patient.age}y / {patient.gender} • Blood Group: <strong className="text-red-400">{patient.bloodGroup}</strong> • Type 2 Diabetes, Stage 1 HTN
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/doctor/patients/${patient.id}`}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <span>Open Patient Chart</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
