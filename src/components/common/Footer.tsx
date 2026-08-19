import React from 'react';
import Link from 'next/link';
import { Activity, ShieldCheck, Heart, Lock, AlertCircle, FileCheck2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-sm mt-auto">
      {/* Top Value Banner */}
      <div className="border-b border-slate-100 bg-slate-50/70 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 text-xs">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-sky-600 shrink-0" />
            <div>
              <p className="font-semibold text-slate-800">Patient-Controlled Data</p>
              <p className="text-slate-500">Zero unauthorized medical record sharing.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-teal-600 shrink-0" />
            <div>
              <p className="font-semibold text-slate-800">HIPAA & FHIR Ready</p>
              <p className="text-slate-500">Interoperable HL7/FHIR v4 JSON structures.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Activity className="w-6 h-6 text-blue-600 shrink-0" />
            <div>
              <p className="font-semibold text-slate-800">Clinical Safety Shield</p>
              <p className="text-slate-500">Real-time allergy and drug-drug checks.</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FileCheck2 className="w-6 h-6 text-emerald-600 shrink-0" />
            <div>
              <p className="font-semibold text-slate-800">Full Audit Traceability</p>
              <p className="text-slate-500">Every practitioner access logged in real-time.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-5 gap-8 text-xs">
        <div className="col-span-2 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-black text-slate-900 tracking-tight">MediSphere AI</span>
          </div>
          <p className="text-slate-500 leading-relaxed max-w-sm">
            MediSphere AI provides an intelligent Digital Health Passport, instant emergency QR access, and real-time clinical safety intelligence connecting patients, doctors, and healthcare institutions.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[11px] text-sky-800 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            AI assists. Doctors decide. Patients stay in control.
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-3 uppercase tracking-wider">Patient Portal</h4>
          <ul className="space-y-2 text-slate-500">
            <li><Link href="/patient/dashboard" className="hover:text-sky-600 transition-colors">Health Passport</Link></li>
            <li><Link href="/emergency/HP-2026-984210" className="hover:text-sky-600 transition-colors">Emergency Profile</Link></li>
            <li><Link href="/patient/timeline" className="hover:text-sky-600 transition-colors">Medical Timeline</Link></li>
            <li><Link href="/patient/ai-health" className="hover:text-sky-600 transition-colors">AI Health Assistant</Link></li>
            <li><Link href="/patient/family" className="hover:text-sky-600 transition-colors">Family Health Tree</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-3 uppercase tracking-wider">For Clinicians</h4>
          <ul className="space-y-2 text-slate-500">
            <li><Link href="/doctor/dashboard" className="hover:text-sky-600 transition-colors">Clinical Dashboard</Link></li>
            <li><Link href="/doctor/clinical-copilot" className="hover:text-sky-600 transition-colors">Clinical Copilot</Link></li>
            <li><Link href="/doctor/prescription" className="hover:text-sky-600 transition-colors">Drug Safety Engine</Link></li>
            <li><Link href="/doctor/consultation" className="hover:text-sky-600 transition-colors">AI Doctor Scribe</Link></li>
            <li><Link href="/doctor/referrals" className="hover:text-sky-600 transition-colors">Specialist Referrals</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-slate-900 mb-3 uppercase tracking-wider">Compliance</h4>
          <ul className="space-y-2 text-slate-500">
            <li><Link href="/security" className="hover:text-sky-600 transition-colors">Security Architecture</Link></li>
            <li><Link href="/privacy" className="hover:text-sky-600 transition-colors">Privacy Charter</Link></li>
            <li><Link href="/terms" className="hover:text-sky-600 transition-colors">Terms of Service</Link></li>
            <li><Link href="/patient/consent" className="hover:text-sky-600 transition-colors">Consent Manager</Link></li>
            <li><Link href="/patient/access-log" className="hover:text-sky-600 transition-colors">Audit Logs</Link></li>
          </ul>
        </div>
      </div>

      {/* Medical Disclaimer & Copyright */}
      <div className="border-t border-slate-200 py-4 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <p>
              <strong>Medical Disclaimer:</strong> MediSphere AI is a clinical decision-support and health information system. AI recommendations assist clinicians and empower patients, but do not replace professional medical judgment or physical examination.
            </p>
          </div>
          <div className="text-slate-400 shrink-0">
            © {new Date().getFullYear()} MediSphere AI Inc. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
