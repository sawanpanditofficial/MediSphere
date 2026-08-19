'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Heart, 
  QrCode, 
  FileText, 
  Pill, 
  Calendar, 
  Sparkles, 
  Users, 
  ShieldAlert, 
  ArrowRight,
  Clock,
  CheckCircle2,
  Stethoscope
} from 'lucide-react';
import Link from 'next/link';

export default function DoctorMyHealthPage() {
  const { doctor, patient, setIsQRModalOpen, setQrModalMode } = useApp();

  const handleOpenQR = () => {
    setQrModalMode('normal');
    setIsQRModalOpen(true);
  };

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      {/* Header & Mode Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-xs font-bold flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
              Doctor Personal Health Profile
            </span>
            <span className="text-xs text-slate-500">Logged in as {doctor.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            My Health & Personal Records
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage your personal health passport, prescriptions, upcoming appointments, and family health records.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/doctor/dashboard"
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 flex items-center gap-1.5 transition-all"
          >
            <Stethoscope className="w-4 h-4 text-sky-600" />
            <span>Switch to Doctor Station</span>
          </Link>
          <button
            onClick={handleOpenQR}
            className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-all"
          >
            <QrCode className="w-4 h-4" />
            <span>Show My QR</span>
          </button>
        </div>
      </div>

      {/* Doctor's Personal Health Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Personal Passport Summary */}
        <div className="medical-card p-6 border border-slate-200 bg-white space-y-4 shadow-sm md:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-lg">
                AS
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900">{doctor.name}</h3>
                <p className="text-xs text-slate-500 font-mono">Health ID: HP-2026-DOC-8812</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
              ● Active Passport
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase">Blood Group</span>
              <p className="font-black text-slate-900 text-sm mt-0.5">B+ (Positive)</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase">Known Allergies</span>
              <p className="font-bold text-emerald-700 text-xs mt-0.5">No Known Drug Allergies (NKDA)</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase">Active Meds</span>
              <p className="font-bold text-slate-800 text-xs mt-0.5">Vitamin D3 60k (Weekly)</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-500 font-bold uppercase">Last Health Check</span>
              <p className="font-bold text-slate-800 text-xs mt-0.5">May 2026 (Annual)</p>
            </div>
          </div>
        </div>

        {/* Quick Personal Actions */}
        <div className="medical-card p-6 border border-slate-200 bg-white space-y-3 shadow-sm">
          <h3 className="font-bold text-sm text-slate-900">Personal Health Tools</h3>
          <div className="space-y-2 text-xs">
            <Link
              href="/patient/reports"
              className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between font-semibold text-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-600" />
                <span>Upload Personal Lab Report</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>

            <Link
              href="/patient/ai-health"
              className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between font-semibold text-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>Ask AI Health Assistant</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>

            <Link
              href="/patient/family"
              className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between font-semibold text-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-600" />
                <span>Manage Family Health Tree</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>

            <Link
              href="/patient/appointments"
              className="w-full p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between font-semibold text-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>Book Doctor Appointment</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
