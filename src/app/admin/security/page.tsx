'use client';

import React from 'react';
import { Lock, ShieldCheck, Key, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function AdminSecurityPage() {
  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
          <Lock className="w-7 h-7 text-purple-600" />
          <span>Security Architecture & Cryptographic Governance</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Zero-trust access policies, cryptographic key rotations, and intrusion alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-3 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-700 font-bold">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="text-sm text-slate-900">Encryption & Data At Rest</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            All patient records and FHIR JSON payloads are encrypted with AES-256-GCM. Public QR codes contain ephemeral signed JWT tokens.
          </p>
          <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>FIPS 140-2 / HIPAA Cryptographic Standard Compliant</span>
          </div>
        </div>

        <div className="medical-card p-6 bg-white border border-slate-200 space-y-3 shadow-sm">
          <div className="flex items-center gap-2 text-sky-700 font-bold">
            <Key className="w-5 h-5 text-sky-600" />
            <h3 className="text-sm text-slate-900">Emergency Override Monitoring</h3>
          </div>
          <p className="text-slate-600 leading-relaxed">
            Emergency scans bypass normal consent but trigger an immediate high-priority audit event sent to the patient's notification feed.
          </p>
          <div className="p-2.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-900 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-sky-600" />
            <span>Automated Incident Response & Audit Webhook Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}
