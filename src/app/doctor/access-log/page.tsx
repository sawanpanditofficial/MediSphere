'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { History, ShieldCheck, User, Clock, FileText } from 'lucide-react';

export default function DoctorAccessLogPage() {
  const { doctor, patient } = useApp();

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
          <History className="w-7 h-7 text-cyan-400" />
          <span>Doctor Clinical Access Trail</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Complete audit history of patient records opened and reviewed by {doctor.name}.
        </p>
      </div>

      <div className="space-y-4">
        {patient.accessLogs.filter(l => l.accessorRole === 'Doctor').map((log, idx) => (
          <div key={`${log.id}-${idx}`} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-xs space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-white text-sm">{log.action}</span>
              <span className="font-mono text-slate-400">{log.timestamp}</span>
            </div>
            <p className="text-slate-300"><strong>Patient Target:</strong> {patient.name} ({patient.healthId})</p>
            <p className="text-slate-400"><strong>Clinical Purpose:</strong> {log.reason}</p>
            <div className="flex gap-2 text-[10px] text-slate-500">
              <span>Facility: {log.hospitalOrFacility}</span>
              <span>• IP: {log.ipAddress || '192.168.10.45'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
