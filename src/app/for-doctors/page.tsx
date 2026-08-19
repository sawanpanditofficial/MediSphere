'use client';

import React from 'react';
import Link from 'next/link';
import { Stethoscope, ShieldAlert, Sparkles, Pill, Clock, ArrowRight } from 'lucide-react';

export default function ForDoctorsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-black text-white">Empowering Clinicians With AI Safety</h1>
        <p className="text-slate-300 text-sm">
          "AI assists. Doctors decide." Spend less time typing notes and eliminate preventable medication errors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <Pill className="w-6 h-6 text-red-400" />
          <h3 className="font-bold text-white text-base">Live Medication Safety</h3>
          <p className="text-xs text-slate-400">Instant as-you-type checks for allergy cross-reactivity and drug-drug interactions.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <Sparkles className="w-6 h-6 text-blue-400" />
          <h3 className="font-bold text-white text-base">AI Doctor Scribe</h3>
          <p className="text-xs text-slate-400">Dictate consultation notes and generate structured SOAP documentation in seconds.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <Clock className="w-6 h-6 text-cyan-400" />
          <h3 className="font-bold text-white text-base">"What Changed?" Engine</h3>
          <p className="text-xs text-slate-400">Instantly see longitudinal diffs, lab variations, and medication adherence trends.</p>
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/doctor/dashboard"
          className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md inline-flex items-center gap-2"
        >
          <span>Open Doctor Clinical Portal</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
