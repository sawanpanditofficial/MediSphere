'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Activity, 
  QrCode, 
  ShieldAlert, 
  Sparkles, 
  Stethoscope, 
  ShieldCheck, 
  ArrowRight,
  Pill,
  FileText,
  Clock,
  Lock
} from 'lucide-react';

export default function HowItWorksPage() {
  const steps = [
    {
      num: '01',
      title: 'Generate Your Unique Digital Health Passport',
      desc: 'Patients receive an authenticated Health ID and personal scannable QR code. Upload past paper files, PDF labs, or prescriptions.',
      icon: QrCode,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 border-cyan-500/30'
    },
    {
      num: '02',
      title: 'AI Automatically Parses & Structures Timeline',
      desc: 'Optical OCR and NLP extract laboratory values (HbA1c, fasting glucose, lipid profile) and builds a multi-year interactive timeline.',
      icon: Clock,
      color: 'text-teal-400',
      bg: 'bg-teal-500/10 border-teal-500/30'
    },
    {
      num: '03',
      title: 'Doctor Scans QR with Instant AI Copilot Insights',
      desc: 'Clinicians immediately see high-risk allergies, "What Changed Since Last Visit?", care gaps, and dictation-powered SOAP notes.',
      icon: Stethoscope,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/30'
    },
    {
      num: '04',
      title: 'Live Medication Safety Engine Validates Every Drug',
      desc: 'Real-time checks stop lethal drug-allergy cross-reactivity (e.g. Penicillin vs Amoxicillin) and drug-drug interactions before Rx issuance.',
      icon: Pill,
      color: 'text-red-400',
      bg: 'bg-red-500/10 border-red-500/30'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950 px-3.5 py-1 rounded-full border border-cyan-800">
          Architecture & Flow
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-white">
          How MediSphere AI Works
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          From emergency paramedic scans to complex multi-specialty consultations, MediSphere creates a unified, tamper-evident digital relationship between patient and doctor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className={`w-12 h-12 rounded-2xl ${s.bg} border flex items-center justify-center ${s.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-2xl font-black text-slate-700">{s.num}</span>
              </div>
              <h3 className="text-xl font-bold text-white">{s.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{s.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-cyan-950 border border-cyan-500/40 text-center space-y-6 shadow-2xl">
        <h2 className="text-2xl sm:text-3xl font-black text-white">Experience the platform in action</h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/patient/dashboard"
            className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-md"
          >
            Launch Patient Passport Demo
          </Link>
          <Link
            href="/doctor/dashboard"
            className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md"
          >
            Launch Doctor Station Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
