'use client';

import React from 'react';
import { Lock, ShieldCheck } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-xs sm:text-sm text-slate-300">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-black text-white">Privacy Charter & Data Rights</h1>
        <p className="text-slate-400">Your health data belongs exclusively to you.</p>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 leading-relaxed">
        <h3 className="text-base font-bold text-white">1. Patient Ownership & Zero Third-Party Monetization</h3>
        <p>MediSphere AI never sells, rents, or shares patient medical data with third-party advertisers or unapproved entities.</p>

        <h3 className="text-base font-bold text-white mt-4">2. Granular Sharing Controls</h3>
        <p>Patients have full discretion over which data categories (Medical History, Prescriptions, Lab Reports, Family History) are accessible to authorized clinicians.</p>

        <h3 className="text-base font-bold text-white mt-4">3. Immutable Access Logging</h3>
        <p>Every clinician and emergency responder access is recorded in an unalterable audit log accessible to the patient at any time.</p>
      </div>
    </div>
  );
}
