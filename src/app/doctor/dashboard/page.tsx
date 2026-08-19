'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Stethoscope, 
  Users, 
  Calendar, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  QrCode, 
  Pill, 
  FileText,
  Activity,
  Heart
} from 'lucide-react';
import Link from 'next/link';

export default function DoctorDashboard() {
  const { doctor, patient, appointments } = useApp();

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Good morning, {doctor.name} 🩺
            </h1>
            <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              Clinical Station Ready
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Max Super Speciality Hospital, Saket • <strong>{appointments.length} consultations in queue</strong>
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <Link
            href="/doctor/scan"
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
          >
            <QrCode className="w-4 h-4" />
            <span>Scan Patient QR</span>
          </Link>
          <Link
            href="/doctor/consultation"
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-all flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4 text-sky-600" />
            <span>Open AI Scribe</span>
          </Link>
        </div>
      </div>

      {/* Clinical KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="medical-card p-5 bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Today's Queue</span>
            <Calendar className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-3xl font-black text-slate-900 mt-2">{appointments.length}</div>
          <span className="text-[10px] text-sky-700 font-medium">1 in waiting room</span>
        </div>

        <div className="medical-card p-5 bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Active Patients</span>
            <Users className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-3xl font-black text-slate-900 mt-2">1,248</div>
          <span className="text-[10px] text-slate-500">Digital Health IDs</span>
        </div>

        <div className="medical-card p-5 bg-white border border-red-200 shadow-sm">
          <div className="flex items-center justify-between text-red-600 text-xs font-semibold">
            <span>Safety Shield Interceptions</span>
            <AlertTriangle className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-3xl font-black text-red-600 mt-2">3</div>
          <span className="text-[10px] text-red-700 font-medium">1 Critical Allergy Blocked</span>
        </div>

        <div className="medical-card p-5 bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>AI Scribe Efficiency</span>
            <Sparkles className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-3xl font-black text-purple-600 mt-2">89%</div>
          <span className="text-[10px] text-slate-500">Charting time saved</span>
        </div>
      </div>

      {/* Safety Alert Banner */}
      <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
          <div>
            <strong>Patient Alert for {patient.name} ({patient.healthId}):</strong> Severe Penicillin anaphylaxis on file. Drug-drug safety engine active.
          </div>
        </div>
        <Link
          href={`/doctor/patients/${patient.id}`}
          className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs self-start sm:self-auto shrink-0 transition-colors"
        >
          Review Chart
        </Link>
      </div>

      {/* Next Patient & Queue */}
      <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-sky-600" />
            <h3 className="font-bold text-base text-slate-900">Next Patient in Clinic Queue</h3>
          </div>
          <span className="text-xs text-sky-700 font-bold bg-sky-50 px-2.5 py-0.5 rounded-full border border-sky-200">
            Token #A-101
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <div className="space-y-1">
            <h4 className="font-bold text-base text-slate-900">{patient.name} ({patient.age}y / {patient.gender})</h4>
            <p className="text-slate-500 font-mono">Health ID: {patient.healthId} • Blood Group: {patient.bloodGroup}</p>
            <p className="text-slate-600 font-medium">Chief Complaint: Follow-up on blood pressure & metformin tolerability</p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/doctor/patients/${patient.id}`}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5"
            >
              <span>Open Patient Chart</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
