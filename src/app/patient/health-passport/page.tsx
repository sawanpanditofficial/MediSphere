'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PassportCard } from '@/components/patient/PassportCard';
import { 
  FileText, 
  Printer, 
  Download, 
  Share2, 
  ShieldCheck, 
  Lock, 
  AlertTriangle, 
  Activity, 
  Pill, 
  FlaskConical, 
  Users, 
  HeartHandshake,
  Check,
  Eye,
  EyeOff,
  Plus,
  X,
  PhoneCall
} from 'lucide-react';
import Link from 'next/link';

export default function HealthPassportPage() {
  const { patient, addAllergy, addCondition, showToast, setIsQRModalOpen, setQrModalMode } = useApp();

  // Field-level sharing toggles
  const [shareConfig, setShareConfig] = useState({
    shareHistory: true,
    shareAllergies: true,
    shareMedications: true,
    shareLabs: true,
    shareFamily: false,
    shareEmergencyOnly: false,
  });

  const [isAddAllergyModalOpen, setIsAddAllergyModalOpen] = useState(false);
  const [isAddConditionModalOpen, setIsAddConditionModalOpen] = useState(false);

  const [allergyForm, setAllergyForm] = useState({
    substance: '',
    category: 'medication' as const,
    criticality: 'high' as const,
    reaction: ''
  });

  const [conditionForm, setConditionForm] = useState({
    name: '',
    code: 'E11.9',
    category: 'chronic' as const,
    notes: ''
  });

  const handleToggle = (key: keyof typeof shareConfig) => {
    setShareConfig(prev => ({ ...prev, [key]: !prev[key] }));
    showToast('Sharing Permissions Updated', 'Changes saved to your digital health passport privacy policy.', 'info');
  };

  const handleCreateAllergy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allergyForm.substance.trim()) return;
    addAllergy(allergyForm);
    setIsAddAllergyModalOpen(false);
    setAllergyForm({
      substance: '',
      category: 'medication',
      criticality: 'high',
      reaction: ''
    });
  };

  const handleCreateCondition = (e: React.FormEvent) => {
    e.preventDefault();
    if (!conditionForm.name.trim()) return;
    addCondition(conditionForm);
    setIsAddConditionModalOpen(false);
    setConditionForm({
      name: '',
      code: 'E11.9',
      category: 'chronic',
      notes: ''
    });
  };

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <FileText className="w-7 h-7 text-sky-600" />
            <span>Digital Health Passport</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Universal health identity verified under FHIR standards with patient-controlled sharing.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 flex items-center gap-1.5 transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Print Card</span>
          </button>
          <button
            onClick={() => {
              setQrModalMode('normal');
              setIsQRModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
          >
            <Share2 className="w-4 h-4" />
            <span>Share via QR</span>
          </button>
        </div>
      </div>

      {/* Main Physical Style Card */}
      <PassportCard />

      {/* Clinical Profile Management Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Allergies Card */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h3 className="font-bold text-base text-slate-900">Documented Allergies ({patient.allergies.length})</h3>
            </div>
            <button
              onClick={() => setIsAddAllergyModalOpen(true)}
              className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 font-bold hover:bg-red-100 border border-red-200 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Allergy
            </button>
          </div>

          {patient.allergies.length > 0 ? (
            <div className="space-y-2">
              {patient.allergies.map((alg) => (
                <div key={alg.id} className="p-3 rounded-xl bg-red-50/50 border border-red-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-red-900 text-sm">{alg.substance}</strong>
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-red-600 text-white font-bold uppercase">
                      {alg.criticality}
                    </span>
                  </div>
                  <p className="text-red-800">{alg.reaction}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 text-slate-500">
              No known allergies flagged. Click "+ Add Allergy" to document any drug or food sensitivities.
            </div>
          )}
        </div>

        {/* Chronic Conditions Card */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-base text-slate-900">Diagnosed Conditions ({patient.conditions.length})</h3>
            </div>
            <button
              onClick={() => setIsAddConditionModalOpen(true)}
              className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 font-bold hover:bg-purple-100 border border-purple-200 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add Condition
            </button>
          </div>

          {patient.conditions.length > 0 ? (
            <div className="space-y-2">
              {patient.conditions.map((cond) => (
                <div key={cond.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900 text-sm">{cond.name}</strong>
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-sky-100 text-sky-800 font-bold capitalize">
                      {cond.status}
                    </span>
                  </div>
                  <p className="text-slate-600">{cond.notes}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 text-slate-500">
              No chronic conditions recorded. Click "+ Add Condition" to record any medical history.
            </div>
          )}
        </div>
      </div>

      {/* Granular Sharing & Privacy Controls */}
      <div className="medical-card p-6 bg-white border border-slate-200 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Passport Sharing Controls</h2>
              <p className="text-xs text-slate-500">Control what doctors and healthcare facilities see when they scan your QR code.</p>
            </div>
          </div>
          <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            End-to-End Encrypted
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="space-y-0.5">
              <strong className="text-xs text-slate-900 block">Medical History</strong>
              <span className="text-[10px] text-slate-500">Past diagnoses & surgeries</span>
            </div>
            <button
              onClick={() => handleToggle('shareHistory')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${
                shareConfig.shareHistory ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {shareConfig.shareHistory ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="space-y-0.5">
              <strong className="text-xs text-slate-900 block">Active Medications</strong>
              <span className="text-[10px] text-slate-500">Prescriptions & dosages</span>
            </div>
            <button
              onClick={() => handleToggle('shareMedications')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${
                shareConfig.shareMedications ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {shareConfig.shareMedications ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="space-y-0.5">
              <strong className="text-xs text-slate-900 block">Diagnostic Lab Reports</strong>
              <span className="text-[10px] text-slate-500">Blood work & imaging</span>
            </div>
            <button
              onClick={() => handleToggle('shareLabs')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${
                shareConfig.shareLabs ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              {shareConfig.shareLabs ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Add Allergy Modal */}
      {isAddAllergyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span>Add Allergy / Adverse Reaction</span>
              </h3>
              <button onClick={() => setIsAddAllergyModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAllergy} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Substance / Medication *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Penicillin, Amoxicillin, Peanuts"
                  value={allergyForm.substance}
                  onChange={(e) => setAllergyForm({ ...allergyForm, substance: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-semibold focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category *</label>
                  <select
                    value={allergyForm.category}
                    onChange={(e) => setAllergyForm({ ...allergyForm, category: e.target.value as any })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white font-medium"
                  >
                    <option value="medication">Medication / Drug</option>
                    <option value="food">Food / Nut</option>
                    <option value="environment">Environmental</option>
                    <option value="biologic">Biologic</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Criticality *</label>
                  <select
                    value={allergyForm.criticality}
                    onChange={(e) => setAllergyForm({ ...allergyForm, criticality: e.target.value as any })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white font-medium"
                  >
                    <option value="high">High (Anaphylaxis Risk)</option>
                    <option value="medium">Medium (Moderate Rash)</option>
                    <option value="low">Low (Mild Intolerance)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Observed Reaction</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Anaphylactic shock, severe hives, facial edema"
                  value={allergyForm.reaction}
                  onChange={(e) => setAllergyForm({ ...allergyForm, reaction: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddAllergyModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold shadow-xs"
                >
                  Save Allergy Flag
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Condition Modal */}
      {isAddConditionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-600" />
                <span>Add Medical Diagnosis</span>
              </h3>
              <button onClick={() => setIsAddConditionModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCondition} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Condition Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Type 2 Diabetes Mellitus"
                  value={conditionForm.name}
                  onChange={(e) => setConditionForm({ ...conditionForm, name: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-semibold focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">ICD Code / Category</label>
                <input
                  type="text"
                  placeholder="e.g. E11.9 (Chronic)"
                  value={conditionForm.code}
                  onChange={(e) => setConditionForm({ ...conditionForm, code: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Clinical Notes</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Controlled on diet and oral medications"
                  value={conditionForm.notes}
                  onChange={(e) => setConditionForm({ ...conditionForm, notes: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddConditionModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold shadow-xs"
                >
                  Save Diagnosis
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
