'use client';

import React from 'react';
import { Activity, ShieldCheck, HeartHandshake, Sparkles, Award } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-12">
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-black text-white">About MediSphere AI</h1>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
          Transforming fragmented health records into an intelligent, connected, and patient-sovereign care ecosystem.
        </p>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed shadow-xl">
        <h3 className="text-lg font-bold text-white">Our Product Vision</h3>
        <p>
          Every day, medical errors, lost records, and accidental adverse drug reactions claim lives worldwide. MediSphere AI was built to solve this fundamental problem by establishing a continuous digital link between patients and clinicians.
        </p>
        <p>
          We believe in a core healthcare philosophy:
        </p>
        <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/40 text-center font-bold text-sm text-cyan-300">
          "AI assists. Doctors decide. Patients stay in control."
        </div>
      </div>
    </div>
  );
}
