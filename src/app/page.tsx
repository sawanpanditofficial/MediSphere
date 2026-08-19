'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { 
  Activity, 
  QrCode, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Stethoscope, 
  ShieldCheck, 
  FileText, 
  Lock, 
  Layers, 
  TrendingUp, 
  HeartPulse, 
  AlertTriangle, 
  Zap, 
  Users, 
  Globe2, 
  ChevronRight,
  Database,
  Cpu
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function HomePage() {
  const { setIsQRModalOpen, setQrModalMode, patient } = useApp();
  const [testDrugInput, setTestDrugInput] = useState('Amoxicillin 500mg');

  const isConflict = testDrugInput.toLowerCase().includes('amox') || 
                     testDrugInput.toLowerCase().includes('penicillin') ||
                     testDrugInput.toLowerCase().includes('augmentin');

  return (
    <div className="space-y-16 pb-20 overflow-hidden bg-white text-slate-900">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-semibold shadow-xs">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span>AI-Powered Universal Health Platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.15]">
            Unified Health Passport. <br />
            <span className="bg-gradient-to-r from-sky-600 to-teal-600 bg-clip-text text-transparent">
              Clinical Safety. Connected Care.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            MediSphere AI links patient records, emergency first responders, and licensed physicians into a unified, tamper-evident digital health ecosystem with real-time drug safety intelligence.
          </p>

          {/* Core Philosophy Banner */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 max-w-xl mx-auto flex items-center justify-center gap-3 text-xs sm:text-sm font-medium text-slate-700">
            <span className="text-sky-700 font-bold">"AI assists.</span>
            <span className="text-blue-700 font-bold">Doctors decide.</span>
            <span className="text-emerald-700 font-bold">Patients stay in control."</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/signup"
              className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-xs transition-all flex items-center gap-2"
            >
              <Activity className="w-4 h-4" />
              <span>Create Health Passport</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/doctor/dashboard"
              className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm border border-slate-200 shadow-xs transition-all flex items-center gap-2"
            >
              <Stethoscope className="w-4 h-4 text-sky-600" />
              <span>Doctor Station</span>
            </Link>

            <button
              onClick={() => {
                setQrModalMode('emergency');
                setIsQRModalOpen(true);
              }}
              className="px-5 py-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-sm border border-red-200 transition-all flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <span>Offline Emergency QR</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CLINICAL SAFETY ENGINE DEMO */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="medical-card p-6 sm:p-8 bg-slate-50 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">Live Clinical Engine Demo</span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">Real-Time Prescription Safety Interception</h2>
            </div>
            <span className="text-xs font-semibold text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 self-start sm:self-auto">
              Simulating Patient: Sawan Pandit (Penicillin Anaphylaxis)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-6 space-y-3">
              <label className="block text-xs font-bold text-slate-700">Type or select a medication to test live safety verification:</label>
              <input
                type="text"
                value={testDrugInput}
                onChange={(e) => setTestDrugInput(e.target.value)}
                className="w-full p-3 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold text-xs focus:border-sky-500 focus:outline-none"
                placeholder="e.g. Amoxicillin, Ibuprofen, Azithromycin..."
              />

              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setTestDrugInput('Amoxicillin 500mg')}
                  className="px-2.5 py-1 rounded-lg bg-red-100 text-red-800 border border-red-200 font-bold hover:bg-red-200"
                >
                  Test Amoxicillin (Allergy)
                </button>
                <button
                  type="button"
                  onClick={() => setTestDrugInput('Ibuprofen 400mg')}
                  className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 font-bold hover:bg-amber-200"
                >
                  Test Ibuprofen (Interaction)
                </button>
                <button
                  type="button"
                  onClick={() => setTestDrugInput('Azithromycin 500mg')}
                  className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold hover:bg-emerald-200"
                >
                  Test Azithromycin (Safe)
                </button>
              </div>
            </div>

            <div className="md:col-span-6">
              {isConflict ? (
                <div className="p-4 rounded-xl bg-red-50 border-2 border-red-300 text-red-950 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-red-800">
                    <ShieldAlert className="w-5 h-5 text-red-600" />
                    <span>CRITICAL SAFETY ALERT: ALLERGY CONTRAINDICATION</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Patient has a verified severe anaphylaxis reaction to <strong>Penicillin & Beta-Lactam antibiotics</strong>. Prescribing <strong>{testDrugInput}</strong> carries high mortality risk.
                  </p>
                  <div className="p-2 rounded bg-white border border-red-200 text-red-900 font-semibold text-[11px]">
                    Recommendation: Switch to Azithromycin 500mg or Clarithromycin.
                  </div>
                </div>
              ) : testDrugInput.toLowerCase().includes('ibu') ? (
                <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-amber-800">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    <span>MODERATE DRUG-DRUG INTERACTION</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Concurrent NSAID administration with patient's daily <strong>Telmisartan (ARB)</strong> may attenuate antihypertensive efficacy and increase nephrotoxicity.
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>VERIFIED CLINICALLY SAFE</span>
                  </div>
                  <p className="text-[11px]">
                    No active allergy conflicts or drug interactions detected against patient's current medications.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE CORE PILLARS */}
      <section className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
            <QrCode className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900">Digital Health Passport</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Unique Health ID (HP-2026-XXXXXX) with offline-compatible emergency QR, lifetime medical timeline, and patient-controlled sharing.
          </p>
        </div>

        <div className="medical-card p-6 bg-white border border-slate-200 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold">
            <Stethoscope className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900">Clinical Station & AI Copilot</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Doctor station with real camera QR scanner, dual context (Doctor & My Health), AI SOAP note generation, and drug interaction engine.
          </p>
        </div>

        <div className="medical-card p-6 bg-white border border-slate-200 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900">Zero-Trust Security & Audit</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Cryptographically signed emergency tokens, patient consent toggles, and searchable enterprise access audit logs.
          </p>
        </div>
      </section>
    </div>
  );
}
