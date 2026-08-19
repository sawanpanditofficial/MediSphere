'use client';

import React from 'react';
import Link from 'next/link';
import { Activity, ShieldAlert, Sparkles, QrCode, Pill, Clock, ArrowRight } from 'lucide-react';

export default function ForPatientsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-black text-white">Built For Your Continuous Health</h1>
        <p className="text-slate-300 text-sm">
          No more lost paper prescriptions or forgotten allergy records. Take full control of your medical story.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <QrCode className="w-6 h-6 text-cyan-400" />
          <h3 className="font-bold text-white text-base">Digital Health Passport</h3>
          <p className="text-xs text-slate-400">Universal Health ID card with instant QR sharing.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <ShieldAlert className="w-6 h-6 text-red-400" />
          <h3 className="font-bold text-white text-base">Emergency Protection</h3>
          <p className="text-xs text-slate-400">First responders access blood group & critical allergies in seconds.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <Sparkles className="w-6 h-6 text-emerald-400" />
          <h3 className="font-bold text-white text-base">Multilingual AI Assistant</h3>
          <p className="text-xs text-slate-400">Ask symptoms in Hindi, Nepali, or English with safe self-care guidance.</p>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/patient/dashboard"
          className="px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-md inline-flex items-center gap-2"
        >
          <span>Open Patient Portal</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
