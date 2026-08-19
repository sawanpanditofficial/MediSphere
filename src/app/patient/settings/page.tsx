'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Settings, User, ShieldCheck, Bell, Lock, Globe2 } from 'lucide-react';

export default function PatientSettingsPage() {
  const { patient, language, setLanguage, showToast } = useApp();

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
          <Settings className="w-7 h-7 text-cyan-400" />
          <span>Patient Account & Security Settings</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Manage your personal demographic profile, language preferences, and cryptographic access credentials.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
        <h3 className="font-bold text-base text-white border-b border-slate-800 pb-3">Personal Profile</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="text-slate-400 font-semibold">Full Legal Name</label>
            <input
              type="text"
              defaultValue={patient.name}
              className="w-full mt-1 p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400 font-semibold">Digital Health ID</label>
            <input
              type="text"
              disabled
              value={patient.healthId}
              className="w-full mt-1 p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono"
            />
          </div>
          <div>
            <label className="text-slate-400 font-semibold">Registered Phone</label>
            <input
              type="text"
              defaultValue={patient.phone}
              className="w-full mt-1 p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
            />
          </div>
          <div>
            <label className="text-slate-400 font-semibold">Email Address</label>
            <input
              type="email"
              defaultValue={patient.email}
              className="w-full mt-1 p-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={() => showToast('Profile Updated', 'Demographic profile changes saved.', 'success')}
            className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
