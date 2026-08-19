'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Stethoscope, CheckCircle2, ShieldCheck, XCircle, AlertTriangle, Search, Plus } from 'lucide-react';

export default function AdminDoctorsPage() {
  const { allDoctors, verifyDoctor, showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = allDoctors.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.licenseNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Stethoscope className="w-7 h-7 text-purple-600" />
            <span>Doctor Licensure & Credential Management</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Verify state medical council registrations, hospital clinical privileges, and digital prescribing credentials.
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search doctor or license..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-purple-500 shadow-xs"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filteredDoctors.map((doc) => (
          <div key={doc.id} className="medical-card p-5 bg-white border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-900">{doc.name}</h3>
                {doc.verified ? (
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> VERIFIED
                  </span>
                ) : doc.verificationStatus === 'suspended' ? (
                  <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded-full border border-red-200 flex items-center gap-1">
                    <XCircle className="w-3 h-3" /> SUSPENDED
                  </span>
                ) : (
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full border border-amber-200 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> PENDING REVIEW
                  </span>
                )}
              </div>
              <p className="text-xs text-purple-700 font-semibold">{doc.specialty} • {doc.title}</p>
              <p className="text-xs text-slate-500">
                {doc.hospital} • License: <strong className="font-mono text-slate-700">{doc.licenseNumber}</strong> • Experience: {doc.experienceYears} Years
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-center">
              {!doc.verified ? (
                <button
                  onClick={() => verifyDoctor(doc.id, 'verified')}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve & Verify</span>
                </button>
              ) : (
                <button
                  onClick={() => verifyDoctor(doc.id, 'suspended')}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-700 font-semibold text-xs border border-slate-200 transition-colors"
                >
                  Suspend Credential
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
