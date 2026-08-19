'use client';

import React from 'react';
import { Lock, ShieldCheck, Key, FileCheck2 } from 'lucide-react';

export default function SecurityPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-xs sm:text-sm text-slate-300">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-black text-white">Security & Privacy Architecture</h1>
        <p className="text-slate-400">Zero-trust clinical governance, end-to-end cryptographic integrity, and HIPAA/FHIR readiness.</p>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="font-bold text-base text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <span>Patient Data Sovereignty</span>
        </h3>
        <p className="leading-relaxed">
          In MediSphere AI, health data strictly belongs to the patient. Every practitioner query requires active QR or verified consent, and every read or write is permanently logged in a tamper-evident audit trail.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="font-bold text-base text-white flex items-center gap-2">
          <Lock className="w-5 h-5 text-cyan-400" />
          <span>Encryption Standards</span>
        </h3>
        <p className="leading-relaxed">
          Data in transit is protected via TLS 1.3 with Perfect Forward Secrecy. Data at rest is encrypted using AES-256-GCM.
        </p>
      </div>
    </div>
  );
}
