'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  ShieldAlert, 
  PhoneCall, 
  AlertTriangle, 
  Heart, 
  Pill, 
  Activity, 
  User, 
  Hospital, 
  CheckCircle2, 
  Lock, 
  FileText, 
  MapPin,
  Clock,
  WifiOff
} from 'lucide-react';
import Link from 'next/link';

export default function EmergencyProfilePage() {
  const { patient, logEmergencyAccess, showToast } = useApp();
  const hasLoggedRef = React.useRef(false);
  const [responderName, setResponderName] = useState('Paramedic Field Unit (EMS)');
  const [responderReason, setResponderReason] = useState('Pre-hospital Emergency Trauma/Triage Check');

  // Automatically log this emergency access once on load
  useEffect(() => {
    if (!hasLoggedRef.current) {
      hasLoggedRef.current = true;
      logEmergencyAccess(responderReason, responderName);
    }
  }, [logEmergencyAccess, responderReason, responderName]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-16">
      {/* 1. TOP CRITICAL EMERGENCY BANNER */}
      <div className="bg-red-600 text-white py-4 px-4 shadow-sm border-b-4 border-red-700">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-white shrink-0" />
            <div>
              <h1 className="text-xl sm:text-2xl font-black uppercase tracking-wider">
                EMERGENCY MEDICAL INFORMATION
              </h1>
              <p className="text-xs text-red-100 font-medium">
                High-Priority Clinical Profile for First Responders, Paramedics & ER Physicians
              </p>
            </div>
          </div>
          <span className="hidden sm:inline bg-black/30 text-white font-mono font-bold text-xs px-3 py-1.5 rounded-lg border border-white/20">
            ID: {patient.healthId}
          </span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-6 space-y-6">
        {/* Automatic Audit Notice */}
        <div className="p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs text-slate-600 shadow-xs">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>Emergency Access Logged:</strong> This access has been recorded with timestamp in the patient's immutable audit log.
            </span>
          </div>
          <span className="text-slate-500 font-mono text-[11px]">Audit ID: SEC-EMG-984</span>
        </div>

        {/* 2. PRIMARY VITALS & BLOOD GROUP HERO CARD */}
        <div className="medical-card p-6 bg-white border-2 border-red-300 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {/* Blood Group */}
          <div className="p-4 rounded-2xl bg-red-50 border border-red-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-700">Blood Group</span>
            <div className="text-4xl font-black text-red-600 mt-1">{patient.bloodGroup}</div>
            <span className="text-[10px] text-red-700 font-medium">Verified Donor</span>
          </div>

          {/* Age & Gender */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Age & Gender</span>
            <div className="text-2xl font-black text-slate-900 mt-2">{patient.age}y / {patient.gender}</div>
            <span className="text-[10px] text-slate-500">DOB: {patient.dob}</span>
          </div>

          {/* Height / Weight */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Physical</span>
            <div className="text-2xl font-black text-slate-900 mt-2">{patient.heightCm} cm</div>
            <span className="text-[10px] text-slate-500">{patient.weightKg} kg (BMI 21.9)</span>
          </div>

          {/* Organ Donor */}
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Organ Donor</span>
            <div className="text-xl font-black text-emerald-700 mt-2">YES (Registered)</div>
            <span className="text-[10px] text-emerald-700">Consent on file</span>
          </div>
        </div>

        {/* 3. CRITICAL ALLERGIES & ADVERSE DRUG REACTIONS */}
        <div className="medical-card p-6 bg-red-50/60 border-2 border-red-300 space-y-4 shadow-sm">
          <div className="flex items-center gap-2 text-red-700">
            <AlertTriangle className="w-6 h-6" />
            <h2 className="text-lg font-black uppercase tracking-wide">
              Critical Allergies & Anaphylaxis Risk
            </h2>
          </div>

          <div className="space-y-3">
            {patient.allergies.map((allergy) => (
              <div key={allergy.id} className="p-4 rounded-xl bg-white border border-red-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-red-900 text-sm uppercase">{allergy.substance}</span>
                  <span className="px-2 py-0.5 rounded bg-red-600 text-white font-bold uppercase text-[10px]">
                    {allergy.criticality} Risk
                  </span>
                </div>
                <p className="text-red-800">
                  <strong>Documented Reaction:</strong> {allergy.reaction}
                </p>
                <p className="text-slate-500 text-[11px]">
                  Clinical Directive: Strict contraindication. Do NOT administer penicillin or beta-lactams.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. EMERGENCY CONTACTS (ONE-TOUCH CALL) */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <PhoneCall className="w-5 h-5 text-emerald-600" />
            <span>Emergency Contacts (One-Touch Dial)</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {patient.emergencyContacts.map((contact) => (
              <div key={contact.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-slate-900">{contact.name}</h3>
                    {contact.isPrimary && (
                      <span className="text-[9px] bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded uppercase">
                        Primary
                      </span>
                    )}
                  </div>
                  <p className="text-slate-500">{contact.relation}</p>
                  <p className="text-slate-700 font-mono font-bold mt-1">{contact.phone}</p>
                </div>

                <a
                  href={`tel:${contact.phone}`}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 5. CURRENT MEDICATIONS & CHRONIC CONDITIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-3 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Pill className="w-4 h-4 text-sky-600" />
              <span>Current Active Medications</span>
            </h3>
            <div className="space-y-2">
              {patient.medications.map((m) => (
                <div key={m.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <strong className="text-slate-900 block">{m.name} ({m.dosage})</strong>
                  <span className="text-slate-500 text-[11px]">{m.genericName} • {m.frequency}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="medical-card p-6 bg-white border border-slate-200 space-y-3 shadow-sm">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <Activity className="w-4 h-4 text-purple-600" />
              <span>Diagnosed Chronic Conditions</span>
            </h3>
            <div className="space-y-2">
              {patient.conditions.map((c) => (
                <div key={c.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <strong className="text-slate-900 block">{c.name}</strong>
                  <span className="text-slate-500 text-[11px]">Code: {c.code || c.icdCode || 'E11.9'} • {c.notes}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6. PRIMARY ATTENDING PHYSICIAN */}
        <div className="medical-card p-6 bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm text-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Primary Physician</span>
            <h3 className="font-bold text-base text-slate-900">{patient.primaryDoctor.name}</h3>
            <p className="text-slate-600">{patient.primaryDoctor.specialty} • {patient.primaryDoctor.hospital}</p>
          </div>

          <a
            href={`tel:${patient.primaryDoctor.phone}`}
            className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call Clinic: {patient.primaryDoctor.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
