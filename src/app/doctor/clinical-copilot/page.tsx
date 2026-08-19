'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { AIService } from '@/lib/ai-service';
import { 
  Sparkles, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  FileText, 
  Clock, 
  ShieldCheck,
  Stethoscope
} from 'lucide-react';
import Link from 'next/link';

export default function ClinicalCopilotWorkbenchPage() {
  const { patient, doctor } = useApp();

  const summary = AIService.summarizePatient(patient);
  const diffs = AIService.getWhatChangedSinceLastVisit(patient);

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Sparkles className="w-7 h-7 text-purple-600" />
            <span>AI Clinical Decision Support Workbench</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Explainable AI decision engine summarizing 5-year patient history, longitudinal diffs, and evidence-backed considerations.
          </p>
        </div>

        <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-xs flex items-center gap-2 shadow-xs self-start sm:self-center">
          <span className="text-slate-500">Patient:</span>
          <strong className="text-slate-900">{patient.name} ({patient.healthId})</strong>
        </div>
      </div>

      {/* Philosophy Banner */}
      <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 flex items-center gap-3 text-xs text-purple-900">
        <ShieldCheck className="w-5 h-5 text-purple-600 shrink-0" />
        <div>
          <strong>Clinical Governance Standard:</strong> "AI assists. Doctors decide." All clinical insights are formulated for physician review and never substitute independent judgment.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Box 1: What Changed Since Last Visit? */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-sky-600" />
              <h3 className="font-bold text-base text-slate-900">What Changed Since Last Visit?</h3>
            </div>
            <span className="text-xs text-sky-700 font-mono font-semibold">{diffs.timeSinceLastVisit}</span>
          </div>

          <div className="space-y-3">
            {diffs.changes.map((c, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{c.title}</h4>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    c.type === 'alert' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {c.type}
                  </span>
                </div>
                <p className="text-slate-600">{c.description}</p>
                <p className="text-[11px] text-sky-800 bg-white p-2 rounded border border-slate-200">
                  <strong>Clinical Significance:</strong> {c.clinicalSignificance}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Box 2: Longitudinal Care Gaps */}
        <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-base text-slate-900">Preventive Care Gaps & Recommendations</h3>
            </div>
            <span className="text-xs text-purple-700 font-bold bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
              Guideline Matched
            </span>
          </div>

          <div className="space-y-3">
            {summary.recommendedFocusAreas.map((area, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{area}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
