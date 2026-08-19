'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CopilotSidebar } from '@/components/doctor/CopilotSidebar';
import { 
  User, 
  Activity, 
  Pill, 
  FlaskConical, 
  Clock, 
  Users, 
  History, 
  AlertTriangle, 
  Stethoscope, 
  Sparkles, 
  FileText, 
  ShieldCheck, 
  Calendar, 
  Share2, 
  Lock 
} from 'lucide-react';
import Link from 'next/link';

export default function DoctorPatientChartPage() {
  const { patient } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline' | 'medications' | 'labs' | 'family' | 'access'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview & Vitals', icon: Activity },
    { id: 'timeline', label: 'Longitudinal Timeline', icon: Clock },
    { id: 'medications', label: 'Active Medications', icon: Pill },
    { id: 'labs', label: 'Lab Reports Panel', icon: FlaskConical },
    { id: 'family', label: 'Family History', icon: Users },
    { id: 'access', label: 'Access Audit History', icon: History },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 -m-4 sm:-m-6 lg:-m-8 min-h-[calc(100vh-100px)]">
      {/* Left / Center Clinical Workspace */}
      <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
        {/* Patient Header Card */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 font-black text-xl flex items-center justify-center border border-sky-200">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-slate-900">{patient.name}</h1>
                  <span className="text-[10px] font-mono bg-sky-50 text-sky-700 px-2 py-0.5 rounded border border-sky-200 font-bold">
                    {patient.healthId}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {patient.age}y / {patient.gender} • Blood Group: <strong className="text-red-600">{patient.bloodGroup}</strong> • Height: {patient.heightCm} cm • Weight: {patient.weightKg} kg
                </p>
              </div>
            </div>

            {/* Quick Action CTAs for Doctor */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              <Link
                href="/doctor/consultation"
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-all flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4 text-sky-600" />
                <span>AI Scribe Note</span>
              </Link>
              <Link
                href="/doctor/prescription"
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
              >
                <Pill className="w-4 h-4" />
                <span>Write Prescription</span>
              </Link>
            </div>
          </div>

          {/* High-Alert Allergy Strip */}
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-950 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
              <span>
                <strong>CRITICAL ALLERGY ALERT:</strong> {patient.allergies[0]?.substance} (Documented severe anaphylaxis in 2022).
              </span>
            </div>
            <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded uppercase">
              Do Not Prescribe Beta-Lactams
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 pb-2 text-xs font-semibold">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-sky-600 text-white font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="medical-card p-4 bg-white border border-slate-200 shadow-sm">
                <span className="text-slate-500 font-bold block uppercase text-[10px]">Blood Pressure</span>
                <strong className="text-xl text-slate-900 mt-1 block">122/79 mmHg</strong>
                <span className="text-[10px] text-emerald-700 font-semibold">Controlled on Telmisartan</span>
              </div>
              <div className="medical-card p-4 bg-white border border-slate-200 shadow-sm">
                <span className="text-slate-500 font-bold block uppercase text-[10px]">Fasting Glucose</span>
                <strong className="text-xl text-slate-900 mt-1 block">105 mg/dL</strong>
                <span className="text-[10px] text-emerald-700 font-semibold">Down from 114</span>
              </div>
              <div className="medical-card p-4 bg-white border border-slate-200 shadow-sm">
                <span className="text-slate-500 font-bold block uppercase text-[10px]">Latest HbA1c</span>
                <strong className="text-xl text-slate-900 mt-1 block">6.8%</strong>
                <span className="text-[10px] text-emerald-700 font-semibold">Target &lt; 7.0% met</span>
              </div>
              <div className="medical-card p-4 bg-white border border-slate-200 shadow-sm">
                <span className="text-slate-500 font-bold block uppercase text-[10px]">eGFR (Kidney)</span>
                <strong className="text-xl text-slate-900 mt-1 block">94 mL/min</strong>
                <span className="text-[10px] text-slate-500">Stage 1 Normal</span>
              </div>
            </div>

            {/* Active Diagnoses & Problem List */}
            <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
              <h3 className="font-bold text-base text-slate-900">Active Problem List & Diagnoses</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {patient.conditions.map((c) => (
                  <div key={c.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-900 text-sm">{c.name}</strong>
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded uppercase">
                        {c.status}
                      </span>
                    </div>
                    <p className="text-slate-500 font-mono text-[11px]">Code: {c.code || c.icdCode || 'E11.9'} • Diagnosed: {c.diagnosedDate}</p>
                    <p className="text-slate-600">{c.notes}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Timeline */}
        {activeTab === 'timeline' && (
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm text-xs">
            <h3 className="font-bold text-base text-slate-900">Longitudinal Timeline Summary</h3>
            <div className="space-y-3">
              {patient.timeline.map((item) => (
                <div key={item.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900">{item.title}</strong>
                    <span className="font-mono text-slate-500">{item.date}</span>
                  </div>
                  <p className="text-slate-600">{item.description}</p>
                  <p className="text-[11px] text-slate-500">{item.doctor} • {item.hospital}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Medications */}
        {activeTab === 'medications' && (
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">Active Prescriptions</h3>
              <Link href="/doctor/prescription" className="text-sky-600 font-bold hover:underline">
                + Add / Modify Medications
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {patient.medications.map((m) => (
                <div key={m.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900 text-sm">{m.name}</strong>
                    <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-1.5 py-0.5 rounded">
                      {m.dosage}
                    </span>
                  </div>
                  <p className="text-slate-500">{m.genericName} • {m.frequency}</p>
                  <p className="text-slate-600"><strong>Purpose:</strong> {m.purpose}</p>
                  <p className="text-slate-500 text-[11px]">Prescribed by: {m.prescribedBy}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Labs */}
        {activeTab === 'labs' && (
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm text-xs">
            <h3 className="font-bold text-base text-slate-900">Diagnostic Laboratory Reports</h3>
            <div className="space-y-3">
              {patient.reports.map((r) => (
                <div key={r.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900 text-sm">{r.title}</strong>
                    <span className="font-mono text-slate-500">{r.date} • {r.laboratory}</span>
                  </div>
                  <p className="text-slate-600">{r.summary}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                    {r.results.map((res, i) => (
                      <div key={i} className="p-2 rounded bg-white border border-slate-200 text-[11px] flex justify-between">
                        <span className="text-slate-600 truncate">{res.parameter}</span>
                        <strong className={res.flag === 'high' ? 'text-amber-700' : 'text-slate-900'}>{res.value} {res.unit}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Family */}
        {activeTab === 'family' && (
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm text-xs">
            <h3 className="font-bold text-base text-slate-900">Hereditary Family Health History</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {patient.familyHistory.map((fm) => (
                <div key={fm.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900 text-sm">{fm.relationName} ({fm.relation})</strong>
                    <span className="text-slate-500">{fm.age ? `Age ${fm.age}` : ''}</span>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {fm.conditions.map((c, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-red-100 text-red-800 text-[10px] font-semibold">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 6: Access Logs */}
        {activeTab === 'access' && (
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm text-xs">
            <h3 className="font-bold text-base text-slate-900">Patient Chart Access Audit History</h3>
            <div className="space-y-2">
              {patient.accessLogs.map((log, idx) => (
                <div key={`${log.id}-${idx}`} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <strong className="text-slate-900">{log.action} by {log.accessorName}</strong>
                    <p className="text-slate-500">{log.reason}</p>
                  </div>
                  <span className="font-mono text-slate-400 text-[11px]">{log.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Column: AI Clinical Copilot Sidebar */}
      <CopilotSidebar patientId={patient.id} />
    </div>
  );
}
