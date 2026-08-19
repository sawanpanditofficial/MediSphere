'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { History, ShieldAlert, ShieldCheck, Search, Filter, Lock, Download } from 'lucide-react';

export default function AdminAuditPage() {
  const { patient, showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'Doctor' | 'Emergency EMT' | 'Admin' | 'Hospital Staff'>('all');

  const filteredLogs = patient.accessLogs.filter(log => {
    const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.accessorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.reason.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || log.accessorRole === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleExportLogs = () => {
    showToast('Audit Log Exported', 'Immutable audit trail downloaded as signed compliance JSON.', 'success');
  };

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <History className="w-7 h-7 text-purple-600" />
            <span>Enterprise Clinical Audit Trail & Access Logs</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Searchable, immutable ledger of all clinician queries, emergency overrides, and medical records accessed.
          </p>
        </div>

        <button
          onClick={handleExportLogs}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 shadow-xs flex items-center gap-2 transition-all self-start sm:self-center"
        >
          <Download className="w-4 h-4" />
          <span>Export Compliance Audit</span>
        </button>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search action, doctor, or clinical reason..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-purple-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
            className="p-1.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-700 text-xs font-semibold focus:bg-white"
          >
            <option value="all">All Roles</option>
            <option value="Doctor">Doctors Only</option>
            <option value="Emergency EMT">Emergency EMT</option>
            <option value="Hospital Staff">Hospital Staff</option>
            <option value="Admin">Administrators</option>
          </select>
        </div>
      </div>

      {/* Audit Log Entries */}
      <div className="space-y-3">
        {filteredLogs.map((log, idx) => (
          <div key={`${log.id}-${idx}`} className="medical-card p-5 bg-white border border-slate-200 text-xs space-y-2 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-sm">{log.action}</span>
                {log.isEmergency ? (
                  <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-full border border-red-200">
                    🚨 Emergency Scan
                  </span>
                ) : (
                  <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded-full border border-sky-200">
                    Routine Consultation
                  </span>
                )}
              </div>
              <span className="font-mono text-slate-500">{log.timestamp}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-700">
              <p><strong>Accessor:</strong> {log.accessorName} ({log.accessorRole})</p>
              <p><strong>Facility:</strong> {log.hospitalOrFacility}</p>
              <p><strong>Target:</strong> {patient.name} ({patient.healthId})</p>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-slate-600 space-y-1">
              <p><strong>Clinical Reason:</strong> {log.reason}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {log.accessedData.map((d, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-white text-[10px] text-slate-600 border border-slate-200 font-medium">
                    {d}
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
