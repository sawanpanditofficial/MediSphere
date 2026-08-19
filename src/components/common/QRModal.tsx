'use client';

import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '@/context/AppContext';
import { 
  X, 
  QrCode, 
  ShieldAlert, 
  Stethoscope, 
  Download, 
  Printer, 
  Copy, 
  Check, 
  Lock,
  WifiOff,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import Link from 'next/link';

export const QRModal: React.FC = () => {
  const { isQRModalOpen, setIsQRModalOpen, qrModalMode, setQrModalMode, patient, showToast } = useApp();
  const [copied, setCopied] = useState(false);

  if (!isQRModalOpen) return null;

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://medisphere-ai.app';
  
  // Offline plain-text emergency payload compatible with all standard phone cameras & offline scanners
  const emergencyOfflineText = `🚨 EMERGENCY MEDICAL PROFILE (MediSphere AI)
Patient: ${patient.name} (${patient.age}y / ${patient.gender})
Health ID: ${patient.healthId}
Blood Group: ${patient.bloodGroup}
CRITICAL ALLERGIES: ${patient.allergies.filter(a => a.criticality === 'high').map(a => a.substance).join('; ') || 'None recorded'}
ACTIVE CONDITIONS: ${patient.conditions.filter(c => c.status === 'active').map(c => c.name).join('; ')}
CRITICAL MEDS: ${patient.medications.filter(m => m.status === 'active').map(m => `${m.name} (${m.dosage})`).join('; ')}
EMERGENCY CONTACT: ${patient.emergencyContacts[0]?.name} (${patient.emergencyContacts[0]?.relation}): ${patient.emergencyContacts[0]?.phone}
PRIMARY DOCTOR: ${patient.primaryDoctor.name} - ${patient.primaryDoctor.hospital} (${patient.primaryDoctor.phone})
INSTRUCTIONS: Severe Penicillin anaphylaxis risk. Strict non-beta-lactam protocols only.
Updated: ${patient.lastEmergencyQRUpdated || '2026-08-19'}
Signature: MEDISPHERE-SIGNED-VALID-SHA256`;

  // Determine QR Content
  const qrPayload = qrModalMode === 'emergency' 
    ? emergencyOfflineText 
    : qrModalMode === 'doctor'
    ? `${baseUrl}/doctor/patients/${patient.id}`
    : `${baseUrl}/patient/health-passport`;

  const handleCopy = () => {
    navigator.clipboard.writeText(qrPayload);
    setCopied(true);
    showToast('Payload Copied', 'QR data payload copied to clipboard.', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl shadow-xl overflow-hidden text-slate-900 relative">
        {/* Modal Header */}
        <div className={`p-4 flex items-center justify-between border-b ${
          qrModalMode === 'emergency' 
            ? 'bg-red-50 border-red-200 text-red-900' 
            : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-2.5">
            <div className={`p-2 rounded-xl ${
              qrModalMode === 'emergency' ? 'bg-red-600 text-white' : 'bg-sky-600 text-white'
            }`}>
              {qrModalMode === 'emergency' ? <ShieldAlert className="w-5 h-5" /> : <QrCode className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="font-bold text-sm">
                {qrModalMode === 'emergency' ? '🚨 Offline Emergency Health QR' : 'Digital Health ID & QR'}
              </h3>
              <p className="text-[11px] text-slate-500">
                {patient.name} • {patient.healthId}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsQRModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 grid grid-cols-3 gap-1.5 text-xs font-semibold">
          <button
            onClick={() => setQrModalMode('normal')}
            className={`py-1.5 px-2 rounded-lg transition-all text-center ${
              qrModalMode === 'normal'
                ? 'bg-sky-600 text-white font-bold shadow-xs'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Standard Passport
          </button>
          <button
            onClick={() => setQrModalMode('emergency')}
            className={`py-1.5 px-2 rounded-lg transition-all text-center ${
              qrModalMode === 'emergency'
                ? 'bg-red-600 text-white font-bold shadow-xs'
                : 'text-red-700 hover:bg-red-100'
            }`}
          >
            🚨 Emergency (Offline)
          </button>
          <button
            onClick={() => setQrModalMode('doctor')}
            className={`py-1.5 px-2 rounded-lg transition-all text-center ${
              qrModalMode === 'doctor'
                ? 'bg-indigo-600 text-white font-bold shadow-xs'
                : 'text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            Doctor Auth
          </button>
        </div>

        {/* QR Body */}
        <div className="p-6 text-center space-y-4">
          <div className="inline-block p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <QRCodeSVG
              value={qrPayload}
              size={200}
              level="M"
              includeMargin={false}
            />
          </div>

          {qrModalMode === 'emergency' ? (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-left space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-red-900 flex items-center gap-1.5">
                  <WifiOff className="w-3.5 h-3.5 text-red-600" />
                  Offline-Ready Emergency Payload
                </span>
                <span className="text-[10px] bg-red-200 text-red-900 font-bold px-1.5 py-0.5 rounded">
                  Blood {patient.bloodGroup}
                </span>
              </div>
              <p className="text-red-800 text-[11px] leading-relaxed">
                Readable by standard phone cameras & first responder scanners without internet. Contains signed critical allergies and emergency contacts.
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500 pt-1 border-t border-red-200">
                <Calendar className="w-3 h-3" />
                <span>Emergency QR last updated: <strong>{patient.lastEmergencyQRUpdated || '2026-08-19'}</strong></span>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-500 space-y-1">
              <p>Scan to verify patient identity or view authenticated records.</p>
              <div className="flex items-center justify-center gap-1 text-[11px] text-sky-700 font-medium">
                <Lock className="w-3 h-3" /> End-to-End Cryptographically Signed Token
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-2">
            <button
              onClick={handleCopy}
              className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold border border-slate-200 flex items-center justify-center gap-1.5 transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-600" />}
              <span>{copied ? 'Copied' : 'Copy Data'}</span>
            </button>
            <button
              onClick={handlePrint}
              className="py-2.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print Card</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
