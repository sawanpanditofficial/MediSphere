'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { OTHER_DOCTORS } from '@/lib/mock-data';
import { Share2, Stethoscope, CheckCircle2, Building, Send, ArrowRight, User } from 'lucide-react';

export default function DoctorReferralsPage() {
  const { patient, doctor, showToast } = useApp();
  const [selectedSpecialist, setSelectedSpecialist] = useState(OTHER_DOCTORS[0].id);
  const [urgency, setUrgency] = useState<'routine' | 'urgent' | 'stat'>('routine');
  const [clinicalReason, setClinicalReason] = useState('Dilated fundoscopy exam for annual diabetic microvascular surveillance.');

  const handleSendReferral = (e: React.FormEvent) => {
    e.preventDefault();
    const specialist = OTHER_DOCTORS.find(d => d.id === selectedSpecialist);
    showToast('Specialist Referral Transmitted', `Referral package sent to ${specialist?.name} with FHIR token.`, 'success');
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
          <Share2 className="w-7 h-7 text-sky-600" />
          <span>Inter-Hospital Specialist Referral Hub</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Seamlessly refer patients between verified clinical networks with cryptographically signed Health Passport data packages.
        </p>
      </div>

      <div className="medical-card p-6 bg-white border border-slate-200 space-y-5 shadow-sm text-xs text-slate-800">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-bold text-base text-slate-900">Create Specialist Referral</h3>
          <span className="text-xs text-slate-500">Patient: <strong>{patient.name} ({patient.healthId})</strong></span>
        </div>

        <form onSubmit={handleSendReferral} className="space-y-4">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Target Specialist *</label>
            <select
              value={selectedSpecialist}
              onChange={(e) => setSelectedSpecialist(e.target.value)}
              className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-medium focus:bg-white"
            >
              {OTHER_DOCTORS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} — {d.specialty} ({d.hospital})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Referral Urgency *</label>
            <div className="grid grid-cols-3 gap-3">
              {(['routine', 'urgent', 'stat'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setUrgency(level)}
                  className={`py-2 rounded-lg font-bold capitalize transition-all ${
                    urgency === level
                      ? level === 'stat'
                        ? 'bg-red-600 text-white shadow-xs'
                        : level === 'urgent'
                        ? 'bg-amber-600 text-white shadow-xs'
                        : 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {level === 'stat' ? '🚨 STAT (Immediate)' : level === 'urgent' ? '⚠️ Urgent (48h)' : 'Routine'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Clinical Indication & Summary *</label>
            <textarea
              rows={4}
              required
              value={clinicalReason}
              onChange={(e) => setClinicalReason(e.target.value)}
              className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white leading-relaxed"
            />
          </div>

          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 text-[11px]">
            The referral package will include active medications, relevant diagnostic biomarkers, and longitudinal vital summaries with zero-trust cryptographic verification.
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-2 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Transmit Inter-Facility Referral</span>
          </button>
        </form>
      </div>
    </div>
  );
}
