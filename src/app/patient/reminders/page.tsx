'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Bell, Pill, Calendar, AlertCircle, CheckCircle2, Clock } from 'lucide-react';

export default function RemindersPage() {
  const { patient, appointments } = useApp();

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
          <Bell className="w-7 h-7 text-amber-400" />
          <span>Smart Reminders & Notifications</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Automated alerts for daily doses, medication refills, diagnostic tests, and doctor reviews.
        </p>
      </div>

      <div className="space-y-4">
        {/* Medication Reminder */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shrink-0">
            <Pill className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-sm text-white">Morning Dose: Metformin 500mg & Telmisartan 40mg</h4>
            <p className="text-xs text-slate-400">Scheduled for 08:30 AM with breakfast. Adherence record active.</p>
            <span className="text-[10px] text-cyan-400 font-mono">Daily Schedule</span>
          </div>
        </div>

        {/* Appointment Alert */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-sm text-white">Upcoming Consultation with Dr. Ananya Sharma</h4>
            <p className="text-xs text-slate-400">Tomorrow at 10:30 AM at Max Super Speciality Hospital, Saket. Token: A-14.</p>
            <span className="text-[10px] text-emerald-400 font-mono">Confirmed</span>
          </div>
        </div>

        {/* Refill Alert */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shrink-0">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-sm text-white">Medication Refill Warning: Pantoprazole 40mg</h4>
            <p className="text-xs text-slate-400">10 days of medication remaining in current prescription cycle.</p>
            <span className="text-[10px] text-amber-400 font-mono">Pharmacy Notification</span>
          </div>
        </div>
      </div>
    </div>
  );
}
