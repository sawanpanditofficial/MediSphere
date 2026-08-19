'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { PassportCard } from '@/components/patient/PassportCard';
import { 
  Activity, 
  Sparkles, 
  Calendar, 
  Pill, 
  FlaskConical, 
  PhoneCall, 
  ShieldAlert, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  HeartHandshake,
  Plus,
  RotateCcw
} from 'lucide-react';
import Link from 'next/link';

export default function PatientDashboard() {
  const { 
    patient, 
    appointments, 
    isNewUser,
    resetToDemoPatient, 
    setIsQRModalOpen, 
    setQrModalMode, 
    t 
  } = useApp();

  const nextAppointment = appointments[0];
  const activeMeds = patient.medications.filter(m => m.status === 'active');
  const latestReport = patient.reports[0];

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      {/* 1. GREETING & STATUS BANNER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Welcome, {patient.name.split(' ')[0]} 👋
            </h1>
            <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              {isNewUser ? 'Clean Health Record' : 'Health Record Synced'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {nextAppointment 
              ? `Next scheduled review is ${nextAppointment.dateTime} with ${nextAppointment.doctorName}.`
              : 'Your digital health passport is active. Add your medications, lab reports, or family members below.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
          {isNewUser ? (
            <button
              onClick={resetToDemoPatient}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 transition-all flex items-center gap-1.5"
              title="Load demo data with full history"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Load Demo Data</span>
            </button>
          ) : (
            <Link
              href="/signup"
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 transition-all flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Register New Profile</span>
            </Link>
          )}

          <Link
            href="/patient/health-passport"
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
          >
            <span>View Health Passport</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => {
              setQrModalMode('emergency');
              setIsQRModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs border border-red-200 transition-all flex items-center gap-1.5"
          >
            <ShieldAlert className="w-4 h-4 text-red-600" />
            <span>Emergency QR</span>
          </button>
        </div>
      </div>

      {/* 2. DIGITAL HEALTH PASSPORT HERO CARD */}
      <PassportCard />

      {/* 3. CORE METRICS & QUICK ACTIONS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Upcoming Appointment */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2 text-sky-600">
                <Calendar className="w-5 h-5" />
                <h3 className="font-bold text-sm text-slate-900">Upcoming Appointment</h3>
              </div>
              {nextAppointment && (
                <span className="text-[10px] bg-sky-50 text-sky-700 font-semibold px-2 py-0.5 rounded-full border border-sky-200">
                  Token: {nextAppointment.tokenNumber}
                </span>
              )}
            </div>

            {nextAppointment ? (
              <div className="space-y-3">
                <div>
                  <h4 className="font-bold text-base text-slate-900">{nextAppointment.doctorName}</h4>
                  <p className="text-xs text-slate-500">{nextAppointment.doctorSpecialty}</p>
                  <p className="text-xs text-slate-500">{nextAppointment.hospital}</p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between">
                  <span className="text-slate-800 font-semibold">{nextAppointment.dateTime}</span>
                  <span className="text-[11px] text-sky-700 capitalize font-medium">{nextAppointment.mode.replace('_', ' ')}</span>
                </div>
              </div>
            ) : (
              <div className="p-4 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 space-y-2">
                <Calendar className="w-7 h-7 text-slate-400 mx-auto" />
                <p className="text-xs text-slate-500">No appointments currently scheduled.</p>
                <Link
                  href="/patient/appointments"
                  className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Book Consultation
                </Link>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <Link href="/patient/appointments" className="text-sky-600 font-bold hover:underline">
              Manage Bookings →
            </Link>
          </div>
        </div>

        {/* Card 2: Today's Medications */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2 text-sky-600">
                <Pill className="w-5 h-5" />
                <h3 className="font-bold text-sm text-slate-900">Today's Prescriptions</h3>
              </div>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
                Adherence: {patient.adherencePercentage}%
              </span>
            </div>

            {activeMeds.length > 0 ? (
              <div className="space-y-2.5">
                {activeMeds.slice(0, 3).map((med) => (
                  <div key={med.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                    <div>
                      <h4 className="font-bold text-slate-900">{med.name}</h4>
                      <span className="text-[11px] text-slate-500">{med.dosage} • {med.frequency}</span>
                    </div>
                    <Link
                      href="/patient/medications"
                      className="px-2 py-1 rounded-lg bg-sky-50 text-sky-700 font-bold hover:bg-sky-100 border border-sky-200 text-[11px]"
                    >
                      Doses
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 space-y-2">
                <Pill className="w-7 h-7 text-slate-400 mx-auto" />
                <p className="text-xs text-slate-500">No active medications recorded.</p>
                <Link
                  href="/patient/medications"
                  className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs inline-flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Medication
                </Link>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-100">
            <Link href="/patient/medications" className="text-xs text-sky-600 font-bold hover:underline block">
              Open Medication & Dose Tracker →
            </Link>
          </div>
        </div>

        {/* Card 3: AI Clinical Insights & Latest Labs */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2 text-purple-600">
                <Sparkles className="w-5 h-5" />
                <h3 className="font-bold text-sm text-slate-900">AI Health Insights</h3>
              </div>
              <span className="text-[10px] bg-purple-50 text-purple-700 font-semibold px-2 py-0.5 rounded-full border border-purple-200">
                Active Monitoring
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-purple-50/60 border border-purple-200 text-xs space-y-2 text-purple-950">
              <p className="leading-relaxed">
                {latestReport
                  ? `Recent lab diagnostic (${latestReport.title}) indicates stable metabolic baseline.`
                  : 'Your health profile is initialized. Upload lab diagnostics or log vitals to generate longitudinal AI analytics.'}
              </p>
              <div className="flex items-center justify-between pt-1 border-t border-purple-200 text-[11px] text-purple-800">
                <span>Vitals & Biomarkers</span>
                <Link href="/patient/health-trends" className="font-bold underline">
                  View Trends
                </Link>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <span className="font-bold text-slate-700 block">Latest Lab Report:</span>
              {latestReport ? (
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <strong className="text-slate-900 block">{latestReport.title}</strong>
                    <span className="text-[11px] text-slate-500">{latestReport.date} • {latestReport.laboratory}</span>
                  </div>
                  <Link href="/patient/reports" className="text-sky-600 font-bold hover:underline">
                    View
                  </Link>
                </div>
              ) : (
                <div className="p-2.5 rounded-lg bg-slate-50 border border-dashed border-slate-200 flex items-center justify-between text-slate-500">
                  <span>No reports uploaded</span>
                  <Link href="/patient/reports" className="text-sky-600 font-bold hover:underline">
                    + Upload
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <Link href="/patient/reports" className="text-xs text-sky-600 font-bold hover:underline block">
              Manage Lab Reports & Scans →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
