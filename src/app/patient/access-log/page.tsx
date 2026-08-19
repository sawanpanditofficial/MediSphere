'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { 
  History, 
  ShieldAlert, 
  ShieldCheck, 
  Lock, 
  Clock, 
  Hospital, 
  User, 
  FileText,
  AlertTriangle
} from 'lucide-react';

export default function AccessLogPage() {
  const { patient } = useApp();

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
          <History className="w-7 h-7 text-sky-600" />
          <span>Health Record Access & Audit Logs</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Complete transparency into who accessed your medical files, what data was queried, when it occurred, and the clinical purpose.
        </p>
      </div>

      {/* Audit Banner */}
      <div className="medical-card p-5 bg-white border border-slate-200 flex items-center justify-between text-xs text-slate-700 shadow-sm">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Tamper-Evident Access Record</h4>
            <p className="text-slate-500">All reads and writes are cryptographically indexed with IP and accessor credentials.</p>
          </div>
        </div>
        <span className="text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 hidden sm:inline">
          {patient.accessLogs.length} Total Events
        </span>
      </div>

      {/* Log Feed */}
      <div className="space-y-3">
        {patient.accessLogs.map((log, idx) => (
          <div
            key={`${log.id}-${idx}`}
            className={`medical-card p-5 border text-xs space-y-2 shadow-sm ${
              log.isEmergency
                ? 'bg-red-50/50 border-red-200 text-red-950'
                : 'bg-white border-slate-200 text-slate-800'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                {log.isEmergency ? (
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-red-600 text-white flex items-center gap-1">
                    <ShieldAlert className="w-3 h-3" />
                    EMERGENCY ACCESS EXCEPTION
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">
                    {log.accessorRole}
                  </span>
                )}
                <span className="font-bold text-sm text-slate-900">{log.accessorName}</span>
              </div>
              <span className="text-xs font-mono text-slate-500">{log.timestamp}</span>
            </div>

            <div className="space-y-1.5 text-xs text-slate-700">
              <p><strong>Action:</strong> {log.action}</p>
              <p><strong>Facility / Organization:</strong> {log.hospitalOrFacility}</p>
              <p className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-slate-600">
                <strong>Clinical Purpose / Reason:</strong> {log.reason}
              </p>

              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-slate-500 mr-1 font-medium">Accessed Categories:</span>
                {log.accessedData.map((data, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-white text-slate-600 text-[10px] border border-slate-200">
                    {data}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
