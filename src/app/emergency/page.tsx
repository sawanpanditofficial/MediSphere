'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, Search, QrCode, ArrowRight, Activity, PhoneCall } from 'lucide-react';
import Link from 'next/link';

export default function GeneralEmergencyPage() {
  const [healthIdInput, setHealthIdInput] = useState('HP-2026-984210');
  const router = useRouter();

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (healthIdInput.trim()) {
      router.push(`/emergency/${encodeURIComponent(healthIdInput.trim())}`);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-xl w-full space-y-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-800 text-red-300 text-xs font-bold animate-pulse-fast">
          <ShieldAlert className="w-4 h-4 text-red-400" />
          <span>Emergency First Responder Terminal</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            Emergency Health ID Lookup
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
            Scan a patient's physical badge or enter their Health ID to immediately unlock blood group, lethal drug allergies, and emergency contacts.
          </p>
        </div>

        {/* Lookup Form */}
        <form onSubmit={handleLookup} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4 text-left">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Enter Patient Health ID:
            </label>
            <div className="relative">
              <input
                type="text"
                value={healthIdInput}
                onChange={(e) => setHealthIdInput(e.target.value)}
                placeholder="e.g. HP-2026-984210"
                className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono font-bold text-sm focus:outline-none focus:border-red-500 shadow-inner"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 hover:scale-[1.01] transition-all"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Access Emergency Medical File</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Shortcut */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
          <span className="text-slate-400">Sample Demo Patient:</span>
          <Link
            href="/emergency/HP-2026-984210"
            className="text-red-400 font-bold hover:text-red-300 underline flex items-center gap-1"
          >
            <span>Open Sawan Pandit (HP-2026-984210)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
