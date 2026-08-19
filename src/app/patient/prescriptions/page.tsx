'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { 
  FileText, 
  Printer, 
  Download, 
  Pill, 
  QrCode, 
  Stethoscope, 
  ShieldCheck, 
  Calendar,
  CheckCircle2
} from 'lucide-react';

export default function PrescriptionsArchivePage() {
  const { patient, showToast } = useApp();

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
            <FileText className="w-7 h-7 text-cyan-400" />
            <span>Digital Prescriptions Archive</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Digitally signed clinical prescriptions with barcode authentication for pharmacy dispensing.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Printer className="w-4 h-4" />
          <span>Print All Rx</span>
        </button>
      </div>

      {/* Official Prescription Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border-2 border-slate-800 space-y-6 shadow-2xl">
        {/* Prescription Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center font-black text-cyan-400 text-xl">
              Rx
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-950 px-2.5 py-0.5 rounded border border-cyan-800">
                Official Clinical Order
              </span>
              <h3 className="text-lg font-bold text-white mt-1">Max Super Speciality Hospital, Saket</h3>
              <p className="text-xs text-slate-400">Cardiovascular & Preventive Medicine OPD</p>
            </div>
          </div>

          <div className="text-right text-xs text-slate-400 font-mono">
            <p><strong>Date:</strong> 2026-07-28</p>
            <p><strong>Rx Token:</strong> RX-2026-MAX-941</p>
          </div>
        </div>

        {/* Doctor & Patient Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Prescribing Physician</span>
            <h4 className="font-bold text-white text-sm">Dr. Ananya Sharma (MD, MBBS)</h4>
            <p className="text-slate-400">Reg No: MD-98214-DEL • Senior Consultant</p>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Patient Details</span>
            <h4 className="font-bold text-white text-sm">{patient.name} ({patient.age}y / {patient.gender})</h4>
            <p className="text-slate-400">Health ID: {patient.healthId} • Blood: {patient.bloodGroup}</p>
          </div>
        </div>

        {/* Medication Table */}
        <div className="space-y-3">
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-300">Prescribed Regimen:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-[10px] uppercase">
                <tr>
                  <th className="p-3">Medicine & Form</th>
                  <th className="p-3">Dose & Frequency</th>
                  <th className="p-3">Timing</th>
                  <th className="p-3">Duration</th>
                  <th className="p-3">Special Instructions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                {patient.medications.map((med) => (
                  <tr key={med.id} className="hover:bg-slate-950/40">
                    <td className="p-3 font-bold text-white">{med.name}</td>
                    <td className="p-3 font-mono text-cyan-300">{med.dosage} ({med.frequency})</td>
                    <td className="p-3 capitalize">{med.timing.replace('_', ' ')}</td>
                    <td className="p-3 font-mono">90 Days</td>
                    <td className="p-3 text-slate-300">{med.instructions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Clinical Notes & Signature */}
        <div className="pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-6 items-end text-xs">
          <div className="space-y-1 text-slate-400">
            <p><strong>Clinical Advise:</strong> Maintain 30 mins brisk walking. Low glycemic index diet.</p>
            <p><strong>Follow-Up:</strong> In 3 months with repeat Fasting Lipid Profile & HbA1c.</p>
          </div>

          <div className="text-right space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/60 border border-emerald-500/40 rounded-full text-emerald-400 font-bold text-[11px]">
              <ShieldCheck className="w-4 h-4" />
              <span>Cryptographically Signed by Dr. Ananya Sharma</span>
            </div>
            <p className="text-[10px] text-slate-500 font-mono">SHA-256: e3b0c44298fc1c149afbf4c8996fb924</p>
          </div>
        </div>
      </div>
    </div>
  );
}
