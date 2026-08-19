'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Pill, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Sparkles, 
  AlertCircle, 
  Calendar, 
  Check, 
  X, 
  Phone, 
  ShieldAlert,
  HelpCircle,
  Stethoscope,
  Plus,
  Trash2
} from 'lucide-react';

export default function PatientMedicationsPage() {
  const { 
    patient, 
    addMedication,
    deleteMedication,
    markScheduledDose, 
    isExcessDoseDetected, 
    clearExcessDoseWarning, 
    logManualDose,
    healthLiteracyMode,
    setHealthLiteracyMode,
    showToast
  } = useApp();

  const [activeExplainMed, setActiveExplainMed] = useState<any | null>(null);
  const [isAddMedModalOpen, setIsAddMedModalOpen] = useState(false);

  // New Medication Form State
  const [newMedForm, setNewMedForm] = useState({
    name: '',
    genericName: '',
    dosage: '500 mg',
    frequency: 'Twice daily (BD)',
    timing: 'after_meal' as any,
    route: 'Oral',
    instructions: 'Take with water after meals',
    purpose: ''
  });

  const handleCreateMedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedForm.name.trim()) return;

    addMedication(newMedForm);
    setIsAddMedModalOpen(false);
    setNewMedForm({
      name: '',
      genericName: '',
      dosage: '500 mg',
      frequency: 'Twice daily (BD)',
      timing: 'after_meal',
      route: 'Oral',
      instructions: 'Take with water after meals',
      purpose: ''
    });
  };

  const getExplanationText = (med: any) => {
    if (!med.plainExplanation) return null;
    if (healthLiteracyMode === 'very_simple') {
      return {
        what: `Helps with ${med.purpose || 'your condition'}.`,
        how: med.instructions,
        avoid: 'Do not take extra pills.'
      };
    } else if (healthLiteracyMode === 'professional') {
      return {
        what: `${med.genericName} (${med.dosage}) — Standard clinical therapeutic protocol for ${med.purpose || 'symptom management'}.`,
        how: `Administer ${med.dosage} ${med.frequency} per ${med.route || 'oral'} route.`,
        avoid: 'Refer to pharmacological contraindication monograph.'
      };
    } else {
      return med.plainExplanation;
    }
  };

  const allScheduledDoses = patient.medications.flatMap(m => m.scheduledDoses || []);

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header & Literacy Mode Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Pill className="w-7 h-7 text-sky-600" />
            <span>Medications & Daily Dose Schedule</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Track daily scheduled doses, log compliance, and view plain-language medication explanations.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          {/* Health Literacy Switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
            <span className="text-slate-500 px-2 text-[11px] font-bold">Language Mode:</span>
            {(['professional', 'simple', 'very_simple'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setHealthLiteracyMode(mode)}
                className={`px-2.5 py-1 rounded-lg capitalize transition-all ${
                  healthLiteracyMode === mode
                    ? 'bg-sky-600 text-white font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mode === 'very_simple' ? 'Very Simple' : mode}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAddMedModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Medication</span>
          </button>
        </div>
      </div>

      {/* Overdose / Excess Dose Warning Alert Banner */}
      {isExcessDoseDetected && (
        <div className="p-5 rounded-2xl bg-red-50 border-2 border-red-300 text-red-950 space-y-3 shadow-sm animate-fadeIn">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-red-600 text-white shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-red-900 uppercase tracking-wide">
                  ⚠️ DOSE LIMIT EXCEEDED — SAFETY ALERT
                </h3>
                <p className="text-xs text-red-800 mt-1 leading-relaxed">
                  You have recorded more doses than the prescribed schedule. <strong>Do NOT take additional doses</strong> unless explicitly instructed by a qualified healthcare professional.
                </p>
              </div>
            </div>
            <button
              onClick={clearExcessDoseWarning}
              className="text-red-500 hover:text-red-700 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-red-200 text-xs">
            <a
              href="tel:+911126515050"
              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Contact Attending Physician</span>
            </a>
            <a
              href="tel:112"
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-black text-white font-bold flex items-center gap-1.5"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
              <span>Call Emergency Help (112)</span>
            </a>
          </div>
        </div>
      )}

      {/* Today's Scheduled Dose Timeline */}
      <div className="medical-card p-6 bg-white border border-slate-200 space-y-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-sky-600" />
            <h3 className="font-bold text-base text-slate-900">Today's Prescribed Dose Schedule</h3>
          </div>
          <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
            Adherence: {patient.adherencePercentage}%
          </span>
        </div>

        {allScheduledDoses.length > 0 ? (
          <div className="space-y-3">
            {allScheduledDoses.map((dose) => (
              <div
                key={dose.id}
                className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  dose.status === 'taken'
                    ? 'bg-emerald-50/50 border-emerald-200'
                    : dose.status === 'skipped'
                    ? 'bg-slate-100 border-slate-200 opacity-75'
                    : 'bg-white border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 bg-slate-100 text-slate-800 rounded border border-slate-200">
                      {dose.scheduledTime}
                    </span>
                    <h4 className="font-bold text-sm text-slate-900">{dose.medicationName}</h4>
                    {dose.status === 'taken' && (
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Taken at {dose.takenAt || 'On Time'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">{dose.instructions}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 self-start sm:self-center">
                  {dose.status !== 'taken' ? (
                    <>
                      <button
                        onClick={() => markScheduledDose(dose.id, 'taken')}
                        className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Take Dose</span>
                      </button>
                      <button
                        onClick={() => markScheduledDose(dose.id, 'skipped')}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium border border-slate-200"
                      >
                        Skip
                      </button>
                      <button
                        onClick={() => markScheduledDose(dose.id, 'snoozed')}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium border border-slate-200"
                      >
                        Snooze 30m
                      </button>
                    </>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                      <Check className="w-4 h-4" /> Dose Completed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
            <Pill className="w-10 h-10 text-slate-400 mx-auto" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm">No scheduled doses for today</h4>
              <p className="text-xs text-slate-500 mt-1">Add your daily prescriptions or let your physician prescribe medications to start tracking.</p>
            </div>
            <button
              onClick={() => setIsAddMedModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add First Medication</span>
            </button>
          </div>
        )}
      </div>

      {/* Active Prescription Monograph Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-slate-900">Active Prescribed Medications ({patient.medications.length})</h3>
        </div>

        {patient.medications.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {patient.medications.map((med) => (
              <div key={med.id} className="medical-card p-5 border border-slate-200 bg-white space-y-4 shadow-sm flex flex-col justify-between relative">
                <div className="space-y-3">
                  <div className="flex items-start justify-between pr-6">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200">
                        {med.dosage} • {med.frequency}
                      </span>
                      <h4 className="font-bold text-base text-slate-900 mt-1">{med.name}</h4>
                      <p className="text-xs text-slate-500 font-mono">{med.genericName}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteMedication(med.id)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-red-600 p-1"
                    title="Discontinue medication"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1.5">
                    {med.purpose && (
                      <p className="text-slate-700">
                        <strong>Why Prescribed:</strong> {med.purpose}
                      </p>
                    )}
                    <p className="text-slate-600">
                      <strong>Instructions:</strong> {med.instructions}
                    </p>
                    <p className="text-slate-500 text-[11px]">
                      Prescribed by {med.prescribedBy} ({med.doctorHospital})
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => setActiveExplainMed(med)}
                    className="w-full py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs border border-sky-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                    <span>Explain this medicine</span>
                  </button>

                  <button
                    onClick={() => logManualDose(med.id)}
                    className="w-full py-1.5 rounded-lg text-slate-500 hover:text-slate-700 text-[11px] font-medium"
                  >
                    + Log extra / unscheduled dose
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="medical-card p-8 text-center bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm">
            <p className="text-xs text-slate-500">Your medication list is currently clean. Click "Add Medication" above to add your active prescriptions.</p>
          </div>
        )}
      </div>

      {/* Add Medication Modal */}
      {isAddMedModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Pill className="w-5 h-5 text-sky-600" />
                <span>Add Prescribed Medication</span>
              </h3>
              <button onClick={() => setIsAddMedModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateMedication} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Medication Name / Brand *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lipitor (Atorvastatin)"
                  value={newMedForm.name}
                  onChange={(e) => setNewMedForm({ ...newMedForm, name: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-semibold focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Dosage *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 20 mg"
                    value={newMedForm.dosage}
                    onChange={(e) => setNewMedForm({ ...newMedForm, dosage: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Frequency *</label>
                  <select
                    value={newMedForm.frequency}
                    onChange={(e) => setNewMedForm({ ...newMedForm, frequency: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white font-medium"
                  >
                    <option value="Once daily (OD)">Once daily (OD)</option>
                    <option value="Twice daily (BD)">Twice daily (BD)</option>
                    <option value="Three times daily (TDS)">Three times daily (TDS)</option>
                    <option value="As needed (PRN)">As needed (PRN)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Purpose / Indication</label>
                <input
                  type="text"
                  placeholder="e.g. Cholesterol management"
                  value={newMedForm.purpose}
                  onChange={(e) => setNewMedForm({ ...newMedForm, purpose: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Patient Instructions</label>
                <input
                  type="text"
                  placeholder="e.g. Take at bedtime with water"
                  value={newMedForm.instructions}
                  onChange={(e) => setNewMedForm({ ...newMedForm, instructions: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddMedModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-xs"
                >
                  Add to My Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* "Explain My Medicine" Plain Language Modal */}
      {activeExplainMed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-5 text-xs text-slate-700">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-sky-600" />
                <h3 className="font-bold text-base text-slate-900">
                  Plain-Language Medication Guide
                </h3>
              </div>
              <button
                onClick={() => setActiveExplainMed(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <h4 className="font-bold text-sm text-slate-900">{activeExplainMed.name}</h4>
              <p className="text-slate-500 font-mono text-[11px]">{activeExplainMed.genericName} • {activeExplainMed.dosage}</p>
            </div>

            <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div>
                <strong className="text-slate-900 block font-bold mb-0.5">1. What is this medicine?</strong>
                <p className="text-slate-600 leading-relaxed">{activeExplainMed.plainExplanation?.whatIsIt || `${activeExplainMed.name} is a prescribed pharmaceutical.`}</p>
              </div>
              <div>
                <strong className="text-slate-900 block font-bold mb-0.5">2. Why did my doctor prescribe it?</strong>
                <p className="text-slate-600 leading-relaxed">{activeExplainMed.plainExplanation?.whyPrescribed || activeExplainMed.purpose || 'For therapeutic management.'}</p>
              </div>
              <div>
                <strong className="text-slate-900 block font-bold mb-0.5">3. How should I take it?</strong>
                <p className="text-slate-600 leading-relaxed">{activeExplainMed.plainExplanation?.howToTake || activeExplainMed.instructions}</p>
              </div>
              <div>
                <strong className="text-slate-900 block font-bold mb-0.5">4. What should I avoid?</strong>
                <p className="text-slate-600 leading-relaxed">{activeExplainMed.plainExplanation?.whatToAvoid || 'Do not exceed prescribed dosage.'}</p>
              </div>
              <div>
                <strong className="text-slate-900 block font-bold mb-0.5">5. Common side effects?</strong>
                <p className="text-slate-600 leading-relaxed">{activeExplainMed.plainExplanation?.sideEffects || 'Mild symptoms may occur. Consult clinic if persistent.'}</p>
              </div>
            </div>

            <button
              onClick={() => setActiveExplainMed(null)}
              className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
            >
              Close Guide
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
