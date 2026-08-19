'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Lock, 
  ShieldCheck, 
  UserCheck, 
  AlertCircle, 
  Check, 
  X, 
  Sparkles,
  Hospital
} from 'lucide-react';

export default function ConsentPage() {
  const { patient, updateConsent, showToast } = useApp();

  const handleTogglePerm = (docId: string, currentPerms: any, key: string) => {
    const updated = { ...currentPerms, [key]: !currentPerms[key] };
    updateConsent(docId, updated);
  };

  const handleRevokeAll = (docId: string) => {
    updateConsent(docId, {
      medicalHistory: false,
      prescriptions: false,
      labReports: false,
      medications: false,
      familyHistory: false,
      emergencyDataOnly: true
    });
    showToast('Consent Revoked', 'All full-record clinical permissions revoked for this provider.', 'warning');
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
          <Lock className="w-7 h-7 text-sky-600" />
          <span>Consent & Medical Privacy Center</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          You have full legal ownership of your health records. Grant or revoke permissions for each doctor or hospital in real-time.
        </p>
      </div>

      {/* Zero Trust Principle Banner */}
      <div className="medical-card p-6 bg-white border border-slate-200 space-y-2 shadow-sm">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <h2 className="font-bold text-sm text-slate-900">Zero-Trust Consent Architecture</h2>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
          By default, no clinician or hospital can query your longitudinal medical history without either your active QR scan consent, your verified OTP authorization, or a logged emergency first-responder exception.
        </p>
      </div>

      {/* Active Authorizations List */}
      <div className="space-y-4">
        <h3 className="font-bold text-base text-slate-900">Active Healthcare Provider Authorizations</h3>

        <div className="space-y-4">
          {patient.consentSettings.map((consent) => (
            <div key={consent.doctorOrOrgId} className="medical-card p-6 bg-white border border-slate-200 space-y-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-50 text-sky-700 border border-sky-200">
                    <Hospital className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-900">{consent.name}</h4>
                    <p className="text-xs text-slate-500">{consent.roleOrHospital}</p>
                    <span className="text-[10px] text-slate-400">
                      Granted on: {consent.grantedDate} • Valid until: {consent.expiryDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Active Token
                  </span>
                  <button
                    onClick={() => handleRevokeAll(consent.doctorOrOrgId)}
                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-700 text-xs font-semibold border border-slate-200 transition-colors"
                  >
                    Revoke All
                  </button>
                </div>
              </div>

              {/* Granular Permission Toggles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 text-xs">
                {Object.entries(consent.permissions).map(([permKey, isAllowed]) => (
                  <div
                    key={permKey}
                    onClick={() => handleTogglePerm(consent.doctorOrOrgId, consent.permissions, permKey)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between space-y-2 ${
                      isAllowed
                        ? 'bg-emerald-50/60 border-emerald-300 text-emerald-950'
                        : 'bg-slate-50 border-slate-200 text-slate-400'
                    }`}
                  >
                    <span className="font-bold capitalize text-[11px]">
                      {permKey.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] font-semibold">
                        {isAllowed ? 'Allowed' : 'Blocked'}
                      </span>
                      {isAllowed ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <X className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
