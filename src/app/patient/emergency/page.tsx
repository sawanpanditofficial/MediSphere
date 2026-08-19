'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  ShieldAlert, 
  PhoneCall, 
  AlertTriangle, 
  Heart, 
  QrCode, 
  ExternalLink, 
  Lock, 
  Plus, 
  Edit3, 
  Check, 
  Calendar, 
  WifiOff,
  X
} from 'lucide-react';
import Link from 'next/link';

export default function PatientEmergencySettingsPage() {
  const { patient, setIsQRModalOpen, setQrModalMode, updateEmergencyInfo, showToast } = useApp();
  
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [bloodGroup, setBloodGroup] = useState(patient.bloodGroup);
  const [primaryContactPhone, setPrimaryContactPhone] = useState(patient.emergencyContacts[0]?.phone || '+91 98112 34567');
  const [primaryContactName, setPrimaryContactName] = useState(patient.emergencyContacts[0]?.name || 'Sunita Pandit');
  const [criticalAllergy, setCriticalAllergy] = useState('Penicillin & Beta-Lactam Antibiotics');

  const handleSaveEmergencyUpdates = (e: React.FormEvent) => {
    e.preventDefault();
    updateEmergencyInfo({
      bloodGroup,
      emergencyContacts: [
        {
          id: patient.emergencyContacts[0]?.id || 'ec-01',
          name: primaryContactName,
          relation: 'Mother',
          phone: primaryContactPhone,
          isPrimary: true
        },
        ...(patient.emergencyContacts.slice(1))
      ]
    });
    setIsEditModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <ShieldAlert className="w-7 h-7 text-red-600" />
            <span>Emergency Health Profile & Offline QR</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Configure life-critical medical data immediately accessible to first responders and emergency physicians.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 flex items-center gap-1.5 transition-all"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Emergency Info</span>
          </button>
          <button
            onClick={() => {
              setQrModalMode('emergency');
              setIsQRModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all"
          >
            <QrCode className="w-4 h-4" />
            <span>Show Offline Emergency QR</span>
          </button>
        </div>
      </div>

      {/* Emergency Live Preview Tile */}
      <div className="medical-card p-6 bg-red-50/60 border-2 border-red-200 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-base text-red-950">First Responder Emergency Screen Preview</h3>
          </div>
          <Link
            href={`/emergency/${patient.healthId}`}
            className="text-xs text-red-700 hover:text-red-900 font-bold flex items-center gap-1 underline"
          >
            <span>Open Responder Terminal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white border border-red-200">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Blood Group</span>
            <strong className="text-xl text-red-600 font-black">{patient.bloodGroup}</strong>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-red-200">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Critical Allergy</span>
            <strong className="text-xs text-red-700 font-bold truncate block">Penicillin (Severe)</strong>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-red-200">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Primary Contact</span>
            <strong className="text-xs text-slate-900 truncate block">{patient.emergencyContacts[0]?.name}</strong>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-red-200">
            <span className="text-[10px] text-slate-500 block uppercase font-bold">Emergency Phone</span>
            <strong className="text-xs text-emerald-700 font-mono block">{patient.emergencyContacts[0]?.phone}</strong>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-red-200 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <WifiOff className="w-3.5 h-3.5 text-slate-400" />
            Offline emergency payload embedded in QR
          </span>
          <span className="font-semibold text-slate-700">
            Emergency QR last updated: <strong>{patient.lastEmergencyQRUpdated || '2026-08-19'}</strong>
          </span>
        </div>
      </div>

      {/* Emergency Contacts List */}
      <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
        <h3 className="font-bold text-base text-slate-900">Designated Emergency Contacts</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {patient.emergencyContacts.map((contact) => (
            <div key={contact.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-slate-900">{contact.name}</h4>
                  {contact.isPrimary && (
                    <span className="text-[9px] bg-red-100 text-red-800 px-1.5 py-0.5 rounded font-bold uppercase">
                      Primary Contact
                    </span>
                  )}
                </div>
                <p className="text-slate-500 text-xs">{contact.relation}</p>
                <p className="text-slate-700 font-mono font-bold mt-1">{contact.phone}</p>
              </div>

              <a
                href={`tel:${contact.phone}`}
                className="p-2.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1 font-bold transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Emergency Information Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">Update Emergency Information</h3>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEmergencyUpdates} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Blood Group</label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value as any)}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 font-bold text-slate-900 focus:bg-white"
                >
                  <option value="O+">O+ (Positive)</option>
                  <option value="O-">O- (Negative)</option>
                  <option value="A+">A+ (Positive)</option>
                  <option value="A-">A- (Negative)</option>
                  <option value="B+">B+ (Positive)</option>
                  <option value="B-">B- (Negative)</option>
                  <option value="AB+">AB+ (Positive)</option>
                  <option value="AB-">AB- (Negative)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Primary Emergency Contact Name</label>
                <input
                  type="text"
                  required
                  value={primaryContactName}
                  onChange={(e) => setPrimaryContactName(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Primary Emergency Contact Phone</label>
                <input
                  type="tel"
                  required
                  value={primaryContactPhone}
                  onChange={(e) => setPrimaryContactPhone(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-mono focus:bg-white"
                />
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px]">
                Saving will generate an updated, cryptographically signed Emergency QR payload with today's date stamp.
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <Check className="w-4 h-4" />
                  <span>Update & Sign QR</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
