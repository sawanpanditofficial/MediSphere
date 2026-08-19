'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Calendar, Clock, User, Stethoscope, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DoctorAppointmentsQueuePage() {
  const { appointments, patient } = useApp();

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
          <Calendar className="w-7 h-7 text-cyan-400" />
          <span>Doctor Consultation Queue & Schedule</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Review patient appointments, clinic slot schedules, and intake tokens.
        </p>
      </div>

      <div className="space-y-4">
        {appointments.map((apt) => (
          <div key={apt.id} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-cyan-500 text-slate-950 font-bold px-2 py-0.5 rounded uppercase">
                  Token: {apt.tokenNumber}
                </span>
                <span className="text-xs text-slate-400">{apt.dateTime}</span>
              </div>
              <h3 className="font-bold text-lg text-white">{apt.patientName}</h3>
              <p className="text-xs text-slate-300">
                <strong>Chief Complaint:</strong> {apt.chiefComplaint}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/doctor/patients/${apt.patientId}`}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700"
              >
                View Patient Chart
              </Link>
              <Link
                href="/doctor/consultation"
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md"
              >
                Start Scribe
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
