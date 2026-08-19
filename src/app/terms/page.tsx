'use client';

import React from 'react';
import { FileText, AlertCircle } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-xs sm:text-sm text-slate-300">
      <div className="text-center space-y-3">
        <h1 className="text-3xl font-black text-white">Terms of Clinical Service</h1>
        <p className="text-slate-400">Clinical decision-support terms and software disclaimers.</p>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 leading-relaxed">
        <h3 className="text-base font-bold text-white">1. Clinical Decision Support Nature</h3>
        <p>
          MediSphere AI is an advanced clinical decision support platform designed to assist licensed physicians and patients. It does not replace professional medical diagnosis, judgment, or physical examination.
        </p>

        <h3 className="text-base font-bold text-white mt-4">2. Emergency Disclaimer</h3>
        <p>
          In life-threatening emergencies, patients should immediately contact national emergency services (e.g. 112 / 911 / EMS) or proceed to the nearest emergency hospital.
        </p>
      </div>
    </div>
  );
}
