'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import { Activity, ShieldCheck, AlertTriangle, Heart, User, CheckCircle2, Stethoscope, QrCode } from 'lucide-react';
import Link from 'next/link';

export const PassportCard: React.FC = () => {
  const { patient, setIsQRModalOpen, setQrModalMode } = useApp();

  const criticalAllergy = patient.allergies.find(a => a.criticality === 'high') || patient.allergies[0];

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-sky-700 via-blue-800 to-indigo-900 border border-sky-600/30 p-6 sm:p-7 shadow-md text-white">
      {/* Top Card Header */}
      <div className="flex items-center justify-between border-b border-white/15 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center font-bold">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-black tracking-wide text-white uppercase">
                Digital Health Passport
              </span>
              <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                OFFICIAL ID
              </span>
            </div>
            <p className="text-[11px] text-sky-100">Universal Digital Healthcare Credential</p>
          </div>
        </div>

        {/* Security Chip Badge */}
        <div className="w-10 h-7 rounded-md bg-amber-400 border border-amber-300 shadow-xs flex items-center justify-center">
          <div className="w-6 h-4 border border-amber-700/30 rounded flex flex-col justify-around py-0.5 px-0.5">
            <div className="h-[1px] bg-amber-800/40 w-full" />
            <div className="h-[1px] bg-amber-800/40 w-full" />
          </div>
        </div>
      </div>

      {/* Main Info Body */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-5 items-center">
        {/* Left: Patient Details */}
        <div className="md:col-span-8 space-y-3.5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-sky-200">Citizen Name</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">{patient.name}</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
              <span className="text-[10px] text-sky-200 font-semibold block uppercase">Health ID</span>
              <span className="font-mono font-bold text-white text-xs">{patient.healthId}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
              <span className="text-[10px] text-sky-200 font-semibold block uppercase">Blood Group</span>
              <span className="font-bold text-white text-sm">{patient.bloodGroup}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
              <span className="text-[10px] text-sky-200 font-semibold block uppercase">Age / Gender</span>
              <span className="font-bold text-white">{patient.age}y / {patient.gender}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
              <span className="text-[10px] text-sky-200 font-semibold block uppercase">Wellness Score</span>
              <span className="font-bold text-emerald-300 text-sm">{patient.healthScore}/100</span>
            </div>
          </div>

          {/* Critical Allergy Strip */}
          {criticalAllergy ? (
            <div className="p-2.5 rounded-xl bg-red-600/30 border border-red-400/40 flex items-center justify-between text-xs backdrop-blur-xs">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="text-white text-[11px]">
                  <strong>CRITICAL ALLERGY:</strong> {criticalAllergy.substance}
                </span>
              </div>
              <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded uppercase">
                {criticalAllergy.criticality}
              </span>
            </div>
          ) : (
            <div className="p-2.5 rounded-xl bg-emerald-600/20 border border-emerald-400/30 flex items-center justify-between text-xs backdrop-blur-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                <span className="text-white text-[11px]">
                  No known high-risk drug allergies flagged
                </span>
              </div>
              <Link href="/patient/emergency" className="text-[10px] bg-white/20 text-white font-bold px-2 py-0.5 rounded hover:bg-white/30">
                + Add Allergy
              </Link>
            </div>
          )}
        </div>

        {/* Right: Scannable QR Code */}
        <div className="md:col-span-4 flex flex-col items-center justify-center p-3 bg-white/10 backdrop-blur-xs rounded-2xl border border-white/20 space-y-2">
          <div 
            onClick={() => {
              setQrModalMode('normal');
              setIsQRModalOpen(true);
            }}
            className="p-2 bg-white rounded-xl shadow-md cursor-pointer hover:scale-105 transition-transform"
          >
            <QRCodeSVG
              value={`https://medisphere-ai.app/emergency/${patient.healthId}`}
              size={110}
              level="M"
            />
          </div>
          <button
            onClick={() => {
              setQrModalMode('normal');
              setIsQRModalOpen(true);
            }}
            className="text-[11px] text-sky-100 hover:text-white font-semibold flex items-center gap-1"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Tap to enlarge QR</span>
          </button>
        </div>
      </div>
    </div>
  );
};
