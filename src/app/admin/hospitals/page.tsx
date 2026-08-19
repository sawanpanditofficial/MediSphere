'use client';

import React, { useState } from 'react';
import { Building, ShieldCheck, Activity, Plus, Search, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function AdminHospitalsPage() {
  const { showToast } = useApp();
  const [hospitals, setHospitals] = useState([
    { name: 'Max Super Speciality Hospital, Saket', node: 'HL7-FHIR-NODE-01', doctors: 340, status: 'Connected' },
    { name: 'Apollo Hospitals, New Delhi', node: 'HL7-FHIR-NODE-02', doctors: 410, status: 'Connected' },
    { name: 'Fortis Memorial Research Institute', node: 'HL7-FHIR-NODE-03', doctors: 290, status: 'Connected' },
    { name: 'Medanta - The Medicity', node: 'HL7-FHIR-NODE-04', doctors: 380, status: 'Connected' }
  ]);

  const handleAddHospital = () => {
    showToast('New FHIR Endpoint Connected', 'AIIMS New Delhi node provisioned with TLS 1.3 encryption.', 'success');
  };

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Building className="w-7 h-7 text-purple-600" />
            <span>Connected Hospitals & HL7-FHIR Nodes</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Interoperability endpoints, institutional security tokens, and accredited physician networks.
          </p>
        </div>

        <button
          onClick={handleAddHospital}
          className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-xs flex items-center gap-2 transition-all self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          <span>Connect New Hospital Node</span>
        </button>
      </div>

      <div className="space-y-3">
        {hospitals.map((h, i) => (
          <div key={i} className="medical-card p-5 bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <h3 className="font-bold text-base text-slate-900">{h.name}</h3>
              <p className="text-xs text-purple-700 font-mono mt-0.5">{h.node}</p>
              <span className="text-[11px] text-slate-500">{h.doctors} Accredited Physicians</span>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 self-start sm:self-center flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{h.status}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
