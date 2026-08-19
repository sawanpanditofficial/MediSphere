'use client';

import React from 'react';
import { 
  ShieldCheck, 
  Users, 
  Stethoscope, 
  Building, 
  AlertTriangle, 
  Sparkles, 
  Activity, 
  Lock,
  ArrowRight,
  FileText,
  Calendar,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function AdminDashboardPage() {
  const { allDoctors, verifyDoctor, showToast } = useApp();

  const pendingDoctors = allDoctors.filter(d => !d.verified || d.verificationStatus === 'pending');

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Hospital System Control Center
            </h1>
            <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-purple-200">
              Enterprise Governance Node
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Monitor real-time medication safety catches, emergency access events, doctor credentialing, and interoperability endpoints.
          </p>
        </div>
      </div>

      {/* Admin KPIs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="medical-card p-5 bg-white border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Registered Citizens</span>
          <div className="text-3xl font-black text-slate-900 mt-1">42,850</div>
          <span className="text-[10px] text-emerald-600 font-semibold">+18% active growth</span>
        </div>
        <div className="medical-card p-5 bg-white border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Registered Doctors</span>
          <div className="text-3xl font-black text-slate-900 mt-1">{allDoctors.length}</div>
          <span className="text-[10px] text-amber-600 font-semibold">{pendingDoctors.length} pending verification</span>
        </div>
        <div className="medical-card p-5 bg-white border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Safety Catches</span>
          <div className="text-3xl font-black text-red-600 mt-1">682</div>
          <span className="text-[10px] text-red-700 font-semibold">Allergies & Interactions</span>
        </div>
        <div className="medical-card p-5 bg-white border border-slate-200 shadow-sm">
          <span className="text-[11px] font-bold text-slate-500 uppercase">Emergency Scans</span>
          <div className="text-3xl font-black text-amber-600 mt-1">154</div>
          <span className="text-[10px] text-slate-500 font-semibold">100% Audit logged</span>
        </div>
      </div>

      {/* Doctor Verification Queue */}
      <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-purple-600" />
            <h3 className="font-bold text-base text-slate-900">Physician Licensure & Verification Queue</h3>
          </div>
          <Link href="/admin/doctors" className="text-xs text-purple-700 font-bold hover:underline">
            View All Doctors →
          </Link>
        </div>

        {pendingDoctors.length > 0 ? (
          <div className="space-y-3">
            {pendingDoctors.map((doc) => (
              <div key={doc.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">{doc.name}</h4>
                    <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded border border-amber-200 uppercase">
                      Pending Review
                    </span>
                  </div>
                  <p className="text-slate-600 mt-0.5">{doc.hospital} • Specialty: {doc.specialty} • License: <span className="font-mono font-bold">{doc.licenseNumber}</span></p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => verifyDoctor(doc.id, 'verified')}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve License</span>
                  </button>
                  <button
                    onClick={() => verifyDoctor(doc.id, 'rejected')}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-red-100 text-slate-700 hover:text-red-700 font-bold text-xs transition-colors"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>All registered physician credentials have been verified.</span>
          </div>
        )}
      </div>

      {/* Quick Access Modules */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/admin/users"
          className="medical-card p-5 bg-white border border-slate-200 hover:border-purple-300 transition-all shadow-sm space-y-2"
        >
          <Users className="w-6 h-6 text-purple-600" />
          <h4 className="font-bold text-sm text-slate-900">Citizen & Patient Registry</h4>
          <p className="text-xs text-slate-500">Manage citizen Health IDs, emergency flags, and account status.</p>
        </Link>

        <Link
          href="/admin/audit"
          className="medical-card p-5 bg-white border border-slate-200 hover:border-purple-300 transition-all shadow-sm space-y-2"
        >
          <Activity className="w-6 h-6 text-sky-600" />
          <h4 className="font-bold text-sm text-slate-900">Enterprise Access Audit Trail</h4>
          <p className="text-xs text-slate-500">Searchable immutable log of doctor and first-responder accesses.</p>
        </Link>

        <Link
          href="/admin/hospitals"
          className="medical-card p-5 bg-white border border-slate-200 hover:border-purple-300 transition-all shadow-sm space-y-2"
        >
          <Building className="w-6 h-6 text-teal-600" />
          <h4 className="font-bold text-sm text-slate-900">Hospital & FHIR Nodes</h4>
          <p className="text-xs text-slate-500">Manage connected medical institutions and HL7 FHIR endpoints.</p>
        </Link>
      </div>
    </div>
  );
}
