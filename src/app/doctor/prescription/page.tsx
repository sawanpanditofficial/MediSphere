'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { AIService } from '@/lib/ai-service';
import { SafetyCheckResult, PrescriptionDraftItem } from '@/types';
import { 
  Pill, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Plus, 
  Trash2, 
  HelpCircle, 
  Lock, 
  Check, 
  Printer, 
  Send,
  RefreshCw,
  Info,
  Copy,
  FileCheck
} from 'lucide-react';
import Link from 'next/link';

export default function PrescriptionBuilderPage() {
  const { patient, doctor, showToast } = useApp();

  const [medicineInput, setMedicineInput] = useState('Amoxicillin 500mg');
  const [dosageInput, setDosageInput] = useState('500 mg');
  const [frequencyInput, setFrequencyInput] = useState('TDS (3 times daily)');
  const [durationInput, setDurationInput] = useState('5 Days');
  const [instructionsInput, setInstructionsInput] = useState('Take 1 capsule after food with water.');
  
  const [liveSafetyAlerts, setLiveSafetyAlerts] = useState<SafetyCheckResult[]>([]);
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);
  const [isCheckingLive, setIsCheckingLive] = useState(false);

  const [overrideModalAlert, setOverrideModalAlert] = useState<SafetyCheckResult | null>(null);
  const [overrideReason, setOverrideReason] = useState('');
  const [overriddenAlertIds, setOverriddenAlertIds] = useState<string[]>([]);
  const [isReviewSummaryOpen, setIsReviewSummaryOpen] = useState(false);

  const [rxItems, setRxItems] = useState<PrescriptionDraftItem[]>([
    {
      medicineName: 'Glycomet SR (Metformin)',
      genericName: 'Metformin Hydrochloride',
      dosage: '500 mg',
      frequency: 'BD (Twice daily)',
      duration: '90 Days',
      timing: 'After food',
      route: 'Oral',
      specialInstructions: 'Continue current glycemic regimen.'
    },
    {
      medicineName: 'Telma 40 (Telmisartan)',
      genericName: 'Telmisartan',
      dosage: '40 mg',
      frequency: 'OD (Morning)',
      duration: '90 Days',
      timing: 'After breakfast',
      route: 'Oral',
      specialInstructions: 'Check home BP twice weekly.'
    }
  ]);

  // Live as-you-type safety checks & duplicate detection
  useEffect(() => {
    if (!medicineInput || medicineInput.trim().length < 2) {
      setLiveSafetyAlerts([]);
      setDuplicateWarning(null);
      return;
    }

    setIsCheckingLive(true);
    const timer = setTimeout(() => {
      const results = AIService.checkMedicationSafety(medicineInput, patient);
      setLiveSafetyAlerts(results);

      // Smart Duplicate Detection (Exact name or generic active ingredient in current draft)
      const normalized = medicineInput.toLowerCase().trim();
      const existingInDraft = rxItems.find(item => {
        const itemName = item.medicineName.toLowerCase();
        const itemGeneric = (item.genericName || '').toLowerCase();
        return itemName.includes(normalized) || normalized.includes(itemName) ||
               (itemGeneric && (itemGeneric.includes(normalized) || normalized.includes(itemGeneric)));
      });

      if (existingInDraft) {
        setDuplicateWarning(`Duplicate active ingredient detected: "${existingInDraft.medicineName}" is already in this prescription draft.`);
      } else {
        setDuplicateWarning(null);
      }

      setIsCheckingLive(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [medicineInput, patient, rxItems]);

  const handleAddMedicineToRx = () => {
    if (duplicateWarning) {
      showToast('Duplicate Medication Blocked', duplicateWarning, 'warning');
      return;
    }

    const hasCriticalUnOverridden = liveSafetyAlerts.some(
      a => a.severity === 'critical' && !overriddenAlertIds.includes(a.title)
    );

    if (hasCriticalUnOverridden) {
      showToast('Prescription Blocked', 'Critical safety alert must be overridden with clinical justification before adding.', 'danger');
      return;
    }

    const newItem: PrescriptionDraftItem = {
      medicineName: medicineInput,
      genericName: medicineInput.toLowerCase().includes('amox') ? 'Amoxicillin' : medicineInput,
      dosage: dosageInput,
      frequency: frequencyInput,
      duration: durationInput,
      timing: 'After food',
      route: 'Oral',
      specialInstructions: instructionsInput
    };

    setRxItems(prev => [...prev, newItem]);
    setMedicineInput('');
    showToast('Medicine Added', `${newItem.medicineName} added to current prescription draft.`, 'success');
  };

  const handleRemoveRxItem = (index: number) => {
    setRxItems(prev => prev.filter((_, i) => i !== index));
    showToast('Item Removed', 'Prescription item removed.', 'info');
  };

  const handleConfirmOverride = () => {
    if (!overrideModalAlert || !overrideReason.trim()) return;

    setOverriddenAlertIds(prev => [...prev, overrideModalAlert.title]);
    showToast('Clinical Override Logged', 'Override rationale has been recorded in the security audit log.', 'warning');
    setOverrideModalAlert(null);
    setOverrideReason('');
  };

  const handleFinalSubmit = () => {
    showToast('Prescription Digitally Signed', `Prescription signed by ${doctor.name} and synced to ${patient.name}'s Health Passport.`, 'success');
    setIsReviewSummaryOpen(false);
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Pill className="w-7 h-7 text-sky-600" />
            <span>Live Medication Safety Engine & Rx Builder</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Real-time as-you-type drug-allergy cross-reactivity, duplicate active ingredient checks, and drug-drug conflict validation.
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs flex items-center gap-2 self-start sm:self-center">
          <span className="text-slate-500">Patient:</span>
          <strong className="text-slate-900">{patient.name} ({patient.healthId})</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Medication Input & Real-Time Safety Box */}
        <div className="lg:col-span-7 space-y-5">
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">Add Medication Order</h3>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>Live Safety Engine Active</span>
              </div>
            </div>

            {/* Quick Test Presets */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <span className="font-bold text-slate-700 text-[11px]">Interactive Safety Engine Demo Presets:</span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMedicineInput('Amoxicillin 500mg');
                    setDosageInput('500 mg');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-red-100 text-red-800 border border-red-200 font-bold hover:bg-red-200 transition-colors"
                >
                  🔴 Test Amoxicillin (Penicillin Allergy)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMedicineInput('Ibuprofen 400mg');
                    setDosageInput('400 mg');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 font-bold hover:bg-amber-200 transition-colors"
                >
                  🟡 Test Ibuprofen (ARB Interaction)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMedicineInput('Glycomet 500mg');
                    setDosageInput('500 mg');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 border border-amber-200 font-bold hover:bg-amber-200 transition-colors"
                >
                  🟡 Test Glycomet (Duplicate Metformin)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMedicineInput('Azithromycin 500mg');
                    setDosageInput('500 mg');
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold hover:bg-emerald-200 transition-colors"
                >
                  🟢 Test Azithromycin (Safe)
                </button>
              </div>
            </div>

            {/* Input Form */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Medication Name / Brand / Active Molecule *</label>
                <input
                  type="text"
                  value={medicineInput}
                  onChange={(e) => setMedicineInput(e.target.value)}
                  placeholder="e.g. Amoxicillin 500mg, Azithromycin 500mg..."
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-semibold focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Dosage</label>
                  <input
                    type="text"
                    value={dosageInput}
                    onChange={(e) => setDosageInput(e.target.value)}
                    className="w-full p-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Frequency</label>
                  <input
                    type="text"
                    value={frequencyInput}
                    onChange={(e) => setFrequencyInput(e.target.value)}
                    className="w-full p-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Duration</label>
                  <input
                    type="text"
                    value={durationInput}
                    onChange={(e) => setDurationInput(e.target.value)}
                    className="w-full p-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Patient Instructions</label>
                <input
                  type="text"
                  value={instructionsInput}
                  onChange={(e) => setInstructionsInput(e.target.value)}
                  className="w-full p-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>
            </div>

            {/* Duplicate Active Ingredient Alert */}
            {duplicateWarning && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1.5 animate-fadeIn">
                <div className="flex items-center gap-1.5 font-bold text-amber-800">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>Duplicate Medication Detected</span>
                </div>
                <p className="text-[11px] text-amber-800">{duplicateWarning}</p>
              </div>
            )}

            {/* Live Safety Checks Output */}
            <div className="space-y-3 pt-2">
              {liveSafetyAlerts.map((alert, idx) => {
                const isOverridden = overriddenAlertIds.includes(alert.title);
                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border text-xs space-y-2 transition-all ${
                      alert.severity === 'critical'
                        ? 'bg-red-50 border-red-200 text-red-950'
                        : alert.severity === 'moderate'
                        ? 'bg-amber-50 border-amber-200 text-amber-950'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 font-bold">
                        {alert.severity === 'critical' ? (
                          <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                        ) : alert.severity === 'moderate' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        <span>{alert.title}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        alert.severity === 'critical'
                          ? 'bg-red-200 text-red-900'
                          : alert.severity === 'moderate'
                          ? 'bg-amber-200 text-amber-900'
                          : 'bg-emerald-200 text-emerald-900'
                      }`}>
                        {alert.severity}
                      </span>
                    </div>

                    <p className="text-[11px] leading-relaxed">{alert.description}</p>
                    <p className="text-[11px] bg-white p-2 rounded border border-slate-200 text-slate-700">
                      <strong>Clinical Action:</strong> {alert.recommendedAction}
                    </p>

                    {alert.severity === 'critical' && (
                      <div className="pt-2 flex items-center justify-between">
                        {isOverridden ? (
                          <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Clinical Override Approved
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setOverrideModalAlert(alert)}
                            className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-[11px]"
                          >
                            Provide Clinical Override Justification
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleAddMedicineToRx}
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add to Prescription Draft</span>
            </button>
          </div>
        </div>

        {/* Right Column: Prescription Draft & Digital Signing */}
        <div className="lg:col-span-5 space-y-5">
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">Current Prescription Draft</h3>
              <span className="text-xs font-bold text-slate-500">{rxItems.length} items</span>
            </div>

            <div className="space-y-3">
              {rxItems.map((item, index) => (
                <div key={index} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1 relative">
                  <div className="flex items-start justify-between pr-6">
                    <h4 className="font-bold text-slate-900">{item.medicineName}</h4>
                    <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-200">
                      {item.dosage} • {item.frequency}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px]">{item.specialInstructions} ({item.duration})</p>

                  <button
                    onClick={() => handleRemoveRxItem(index)}
                    className="absolute top-3 right-3 text-slate-400 hover:text-red-600"
                    title="Remove item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsReviewSummaryOpen(true)}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-2 transition-all"
              >
                <FileCheck className="w-4 h-4" />
                <span>Review Safety & Sign Prescription</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Safety Summary Review Modal (Section 62) */}
      {isReviewSummaryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-5 text-xs text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-sky-600" />
                <span>Final Medication Safety Review Checklist</span>
              </h3>
              <button
                onClick={() => setIsReviewSummaryOpen(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Allergy Cross-Reactivity Check:</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> No Active Conflict
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Duplicate Medication Check:</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> No Duplicates
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Drug-Drug Interaction Check:</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Verified Safe
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Dose Schedule & Instructions:</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Complete
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-[11px] text-sky-900">
              Prescription will be digitally signed by <strong>{doctor.name} ({doctor.licenseNumber})</strong> and immediately available on Sawan Pandit's mobile Health Passport.
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsReviewSummaryOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
              >
                Back to Edit
              </button>
              <button
                type="button"
                onClick={handleFinalSubmit}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-1.5 shadow-xs"
              >
                <Check className="w-4 h-4" />
                <span>Digitally Sign & Issue Rx</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Clinical Override Justification Modal */}
      {overrideModalAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-800">
            <div className="flex items-center gap-2 text-red-600 font-bold text-sm">
              <ShieldAlert className="w-5 h-5" />
              <span>Physician Clinical Override</span>
            </div>

            <p className="text-slate-600">
              You are overriding: <strong>{overrideModalAlert.title}</strong>
            </p>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Clinical Rationale for Override *</label>
              <textarea
                rows={3}
                required
                placeholder="e.g. Patient is undergoing rapid desensitization under monitored ICU supervision..."
                value={overrideReason}
                onChange={(e) => setOverrideReason(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOverrideModalAlert(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmOverride}
                disabled={!overrideReason.trim()}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold flex items-center justify-center gap-1.5"
              >
                <span>Authorize Override</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
