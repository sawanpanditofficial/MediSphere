'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { AIService } from '@/lib/ai-service';
import { 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Activity, 
  Pill, 
  Clock, 
  HelpCircle, 
  ChevronRight, 
  TrendingUp, 
  FileText, 
  X 
} from 'lucide-react';

interface CopilotSidebarProps {
  patientId?: string;
}

export const CopilotSidebar: React.FC<CopilotSidebarProps> = () => {
  const { patient } = useApp();
  const [activeTab, setActiveTab] = useState<'summary' | 'changes' | 'considerations'>('summary');
  const [explainModalContent, setExplainModalContent] = useState<string | null>(null);

  const summary = AIService.summarizePatient(patient);
  const diffs = AIService.getWhatChangedSinceLastVisit(patient);

  return (
    <div className="bg-white border-l border-slate-200 w-full lg:w-96 flex flex-col h-full shrink-0 text-slate-800 text-xs shadow-sm">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-purple-100 text-purple-700">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <span>AI Clinical Copilot</span>
              <span className="bg-purple-100 text-purple-700 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase">
                Active
              </span>
            </h3>
            <p className="text-[10px] text-slate-500">Real-time longitudinal decision support</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-center">
        <button
          onClick={() => setActiveTab('summary')}
          className={`py-2 px-1 border-b-2 transition-all ${
            activeTab === 'summary' ? 'border-purple-600 text-purple-700 font-bold bg-white' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Summary
        </button>
        <button
          onClick={() => setActiveTab('changes')}
          className={`py-2 px-1 border-b-2 transition-all ${
            activeTab === 'changes' ? 'border-purple-600 text-purple-700 font-bold bg-white' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          What Changed?
        </button>
        <button
          onClick={() => setActiveTab('considerations')}
          className={`py-2 px-1 border-b-2 transition-all ${
            activeTab === 'considerations' ? 'border-purple-600 text-purple-700 font-bold bg-white' : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          Care Gaps
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'summary' && (
          <div className="space-y-4">
            {/* Headline */}
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700">Patient Synopsis</span>
              <p className="text-slate-800 font-medium leading-relaxed">{summary.headline}</p>
            </div>

            {/* Critical Allergy Flag */}
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-950 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold flex items-center gap-1.5 text-red-900 uppercase text-[10px]">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                  HIGH-RISK ALLERGY WARNING
                </span>
                <button
                  onClick={() => setExplainModalContent('Patient experienced severe anaphylaxis following Penicillin IM administration in 2022. All beta-lactam antibiotics (amoxicillin, augmentin, ampicillin) are strictly contraindicated.')}
                  className="text-[10px] underline text-red-700 hover:text-red-900"
                >
                  Clinical details
                </button>
              </div>
              <p className="text-red-800 text-[11px]">
                Severe Penicillin anaphylaxis. Avoid all beta-lactam antibiotics.
              </p>
            </div>

            {/* Active Diagnoses List */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Active Diagnoses</span>
              <div className="space-y-1.5">
                {patient.conditions.map((c) => (
                  <div key={c.id} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div>
                      <strong className="text-slate-900">{c.name}</strong>
                      <span className="text-[10px] text-slate-500 block">Diagnosed {c.diagnosedDate}</span>
                    </div>
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded uppercase">
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'changes' && (
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Changes Since Last Consultation</span>
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                <span>HbA1c Improved: 7.4% → 6.8%</span>
              </div>
              <p className="text-[11px] text-emerald-800">Achieved glycemic target within 90-day window.</p>
            </div>
            <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-sky-950 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-sky-800">
                <Activity className="w-4 h-4 text-sky-600" />
                <span>BP Controlled: 122/79 mmHg</span>
              </div>
              <p className="text-[11px] text-sky-800">Home monitoring telemetry confirms sustained control on Telmisartan 40mg.</p>
            </div>
          </div>
        )}

        {activeTab === 'considerations' && (
          <div className="space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Recommended Clinical Care Gaps</span>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-800">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Annual Diabetic Retinopathy Screen Due</span>
              </div>
              <p className="text-[11px] text-amber-800">Last dilated eye exam was 14 months ago. Recommend ophthalmology referral.</p>
            </div>
          </div>
        )}
      </div>

      {/* Explanatory Modal */}
      {explainModalContent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 w-full max-w-sm rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="font-bold text-sm text-slate-900">Clinical Safety Insight</h4>
              <button onClick={() => setExplainModalContent(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{explainModalContent}</p>
            <button
              onClick={() => setExplainModalContent(null)}
              className="w-full py-2 rounded-xl bg-sky-600 text-white font-bold text-xs"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
