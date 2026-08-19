'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { AIService } from '@/lib/ai-service';
import { 
  FileText, 
  Sparkles, 
  Mic, 
  MicOff, 
  Check, 
  Edit3, 
  Send, 
  Clock, 
  Stethoscope, 
  User, 
  Save, 
  ShieldCheck, 
  RefreshCw 
} from 'lucide-react';
import Link from 'next/link';

export default function ConsultationScribePage() {
  const { patient, doctor, addTimelineEvent, showToast } = useApp();

  const [rawDictation, setRawDictation] = useState(
    'Patient Sawan Pandit presents for scheduled quarterly cardiometabolic review. Reports good adherence with Metformin 500mg BD and Telma 40. No acute chest pain, palpitations, or breathlessness. Home BP averages 122/80 mmHg. Clinic BP measured 120/78 mmHg, pulse 72 regular. Chest clear bilaterally. HbA1c stable at 6.4%. Advised continuing current oral hypoglycemic and antihypertensive regimen with Mediterranean diet emphasis.'
  );

  const [isRecording, setIsRecording] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const [soapNote, setSoapNote] = useState<any>({
    chiefComplaint: 'Quarterly Cardiometabolic Follow-up & Blood Pressure Review',
    historyOfPresentIllness: `Patient ${patient.name}, ${patient.age}y/M with Type 2 Diabetes (HbA1c 6.4%) and Stage 1 Hypertension. Reports compliance with current medications (${patient.medications.map(m => m.name).join(', ')}). No anginal symptoms or dyspnea.`,
    physicalExamination: 'Pulse: 72 bpm regular. BP: 120/78 mmHg (Right arm sitting). Chest: Clear to auscultation bilaterally. CVS: Normal S1, S2, no murmurs. Abdomen: Soft, non-tender.',
    assessment: '1. Type 2 Diabetes Mellitus — Optimal glycemic control (HbA1c 6.4%).\n2. Essential Hypertension — Target BP achieved on Telmisartan 40mg OD.\n3. Penicillin Allergy — Verified severe anaphylaxis flag.',
    plan: '1. Continue Glycomet SR (Metformin 500mg) BD after meals.\n2. Continue Telma 40 (Telmisartan 40mg) OD morning.\n3. Continue low glycemic index & Mediterranean dietary habits.\n4. Follow-up in 90 days with repeat lipid panel and HbA1c.',
    followUpDays: 90,
  });

  const handleGenerateFromDictation = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const generated = AIService.generateConsultationNote(rawDictation, patient, doctor.name);
      setSoapNote((prev: any) => ({ ...prev, ...generated }));
      setIsGenerating(false);
      showToast('SOAP Note Generated', 'AI successfully structured clinical dictation into SOAP documentation.', 'success');
    }, 1000);
  };

  const handleToggleVoiceRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      showToast('Voice Scribe Active', 'Listening to clinical dictation in real-time...', 'info');
    }
  };

  const handleApproveAndSave = () => {
    addTimelineEvent({
      id: `tl-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      date: new Date().toISOString().split('T')[0],
      type: 'consultation',
      title: `Consultation Note: ${soapNote.chiefComplaint}`,
      description: soapNote.assessment,
      doctor: doctor.name,
      hospital: doctor.hospital,
      details: {
        diagnosis: soapNote.assessment,
        notes: soapNote.plan
      },
      highlight: true
    });

    showToast('Consultation Note Approved', 'Clinical note signed and permanently saved to the patient’s health record.', 'success');
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <FileText className="w-7 h-7 text-sky-600" />
            <span>AI Doctor Scribe & SOAP Note Generator</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Convert clinical speech or unstructured doctor dictations into structured Subjective, Objective, Assessment, and Plan (SOAP) notes.
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs flex items-center gap-2 shadow-xs self-start sm:self-center">
          <span className="text-slate-500">Consultation with:</span>
          <strong className="text-slate-900">{patient.name} ({patient.healthId})</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Dictation Box */}
        <div className="lg:col-span-5 space-y-4">
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">Clinical Voice / Text Dictation</h3>
              <button
                onClick={handleToggleVoiceRecord}
                className={`p-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  isRecording ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-sky-600" />}
                <span>{isRecording ? 'Recording...' : 'Dictate'}</span>
              </button>
            </div>

            <textarea
              rows={8}
              value={rawDictation}
              onChange={(e) => setRawDictation(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:bg-white focus:border-sky-500 focus:outline-none leading-relaxed"
              placeholder="Speak or type clinical encounter details..."
            />

            <button
              onClick={handleGenerateFromDictation}
              disabled={isGenerating || !rawDictation.trim()}
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-2 transition-all"
            >
              {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{isGenerating ? 'Structuring SOAP Note...' : 'Structure SOAP Note with AI'}</span>
            </button>
          </div>
        </div>

        {/* Right: Structured SOAP Note */}
        <div className="lg:col-span-7 space-y-4">
          <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">Structured SOAP Note Preview</h3>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded border border-emerald-200">
                Ready for Review
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <strong className="text-slate-900 block font-bold mb-1">Subjective (Chief Complaint & HPI):</strong>
                <p className="text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">{soapNote.historyOfPresentIllness}</p>
              </div>

              <div>
                <strong className="text-slate-900 block font-bold mb-1">Objective (Physical Examination & Vitals):</strong>
                <p className="text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">{soapNote.physicalExamination}</p>
              </div>

              <div>
                <strong className="text-slate-900 block font-bold mb-1">Assessment (Clinical Diagnoses):</strong>
                <p className="text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100 whitespace-pre-line">{soapNote.assessment}</p>
              </div>

              <div>
                <strong className="text-slate-900 block font-bold mb-1">Plan (Prescription & Follow-up):</strong>
                <p className="text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100 whitespace-pre-line">{soapNote.plan}</p>
              </div>
            </div>

            <button
              onClick={handleApproveAndSave}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs flex items-center justify-center gap-2 transition-all mt-4"
            >
              <Save className="w-4 h-4" />
              <span>Approve & Sign Clinical Encounter Note</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
