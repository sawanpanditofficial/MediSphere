'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Stethoscope, ShieldCheck, Building, Star, Award, CheckCircle2 } from 'lucide-react';

export default function DoctorProfilePage() {
  const { doctor, showToast } = useApp();

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2.5">
          <Stethoscope className="w-7 h-7 text-cyan-400" />
          <span>Doctor Professional Profile</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Verified practitioner credentials, medical board certifications, and clinic affiliations.
        </p>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center font-black text-white text-2xl shadow-lg">
              AS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">{doctor.name}</h3>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 font-bold px-2 py-0.5 rounded border border-emerald-800 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> VERIFIED PRACTITIONER
                </span>
              </div>
              <p className="text-xs text-cyan-300 font-semibold">{doctor.specialty} • {doctor.title}</p>
              <p className="text-xs text-slate-400">{doctor.hospital}</p>
            </div>
          </div>

          <div className="text-right text-xs text-slate-400">
            <p className="font-bold text-white text-base">₹{doctor.consultationFee}</p>
            <span>Consultation Fee</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Medical License Number</span>
            <strong className="text-sm text-white font-mono">{doctor.licenseNumber}</strong>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Experience & Rating</span>
            <strong className="text-sm text-white">{doctor.experienceYears} Years • ⭐ {doctor.rating} ({doctor.reviewsCount} reviews)</strong>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 sm:col-span-2">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">Clinical Biography</span>
            <p className="text-slate-300 mt-1 leading-relaxed">{doctor.about}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
