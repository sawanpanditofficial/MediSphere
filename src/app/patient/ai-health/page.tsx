'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { AIService } from '@/lib/ai-service';
import { TriageEvaluation } from '@/types';
import { 
  Sparkles, 
  Send, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Info, 
  HeartHandshake, 
  PhoneCall, 
  Activity, 
  Stethoscope, 
  ArrowRight,
  RefreshCw,
  User,
  Bot,
  Globe
} from 'lucide-react';
import Link from 'next/link';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  triageResult?: TriageEvaluation;
  time: string;
}

export default function AIHealthPage() {
  const { patient, language, setLanguage, healthLiteracyMode, showToast } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: `Hello ${patient.name.split(' ')[0]}! I am MediSphere AI Health Assistant. You can describe your symptoms in English, Hindi (हिंदी), or Nepali (नेपाली), ask questions about your medications, or request an explanation of your lab reports. How can I assist your health today?`,
      time: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsThinking(true);

    try {
      // Call backend AI API (proxies Google AI Gemini if key is provided)
      let backendText: string | null = null;
      try {
        const res = await fetch('/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'triage',
            query: textToSend,
            language,
            literacyMode: healthLiteracyMode,
            patientContext: {
              age: patient.age,
              gender: patient.gender,
              conditions: patient.conditions
            }
          })
        });
        const data = await res.json();
        if (data?.text) {
          backendText = data.text;
        }
      } catch (apiErr) {
        console.warn('API call failed, falling back to local clinical rules');
      }

      // Structured Clinical Triage
      const triage = AIService.triageSymptoms({
        symptoms: textToSend,
        duration: '1-3 days',
        severityScore: 4,
        age: patient.age,
        knownConditions: patient.conditions.map(c => c.name)
      });

      let aiResponseText = backendText || `I have evaluated your query: "${textToSend}".`;
      if (!backendText) {
        if (triage.riskLevel === 'EMERGENCY') {
          aiResponseText = `🚨 RED FLAG DETECTED: Your symptoms require urgent emergency medical attention. Please review the safety escalation plan below immediately.`;
        } else if (triage.riskLevel === 'HIGH') {
          aiResponseText = `I recommend scheduling a clinical consultation within 12-24 hours for examination.`;
        } else if (triage.riskLevel === 'MODERATE') {
          aiResponseText = `Your symptoms suggest a moderate condition that should be reviewed by a physician if not improving with basic supportive care.`;
        } else {
          aiResponseText = `Your symptoms appear mild and manageable with self-care, hydration, and resting.`;
        }
      }

      const aiMsg: Message = {
        sender: 'ai',
        text: aiResponseText,
        triageResult: triage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error('Error generating AI response:', err);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Sparkles className="w-7 h-7 text-sky-600" />
            <span>AI Health Assistant & Symptom Triage</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Multilingual clinical guidance supporting English, Hindi, and Nepali with structured red-flag safety escalation.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-sky-500"
          >
            <option value="en">English (EN)</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="ne">नेपाली (Nepali)</option>
          </select>
        </div>
      </div>

      {/* Safety Principle Banner */}
      <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 flex items-center gap-3">
        <Info className="w-5 h-5 text-sky-600 shrink-0" />
        <div>
          <strong>Medical Safety Notice:</strong> "AI assists. Doctors decide." This assistant provides general health education and symptom risk triage. It does not provide definitive medical diagnoses.
        </div>
      </div>

      {/* Chat Container */}
      <div className="medical-card bg-white border border-slate-200 flex flex-col h-[560px] shadow-sm overflow-hidden">
        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-2xl space-y-3 ${
                m.sender === 'user'
                  ? 'bg-sky-600 text-white rounded-2xl rounded-tr-xs p-4'
                  : 'bg-slate-50 text-slate-800 rounded-2xl rounded-tl-xs p-4 border border-slate-200'
              }`}>
                <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">{m.text}</p>

                {/* Structured Triage Card */}
                {m.triageResult && (
                  <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs space-y-3 text-slate-800 shadow-xs">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="font-bold text-slate-900">Clinical Risk Assessment:</span>
                      <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                        m.triageResult.riskLevel === 'EMERGENCY'
                          ? 'bg-red-100 text-red-800 border border-red-200'
                          : m.triageResult.riskLevel === 'HIGH'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}>
                        {m.triageResult.riskLevel} PRIORITY
                      </span>
                    </div>

                    {/* Red flags */}
                    {m.triageResult.redFlagAlerts.length > 0 && (
                      <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-900 space-y-1">
                        <strong className="text-[11px] uppercase tracking-wide flex items-center gap-1 font-bold">
                          <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                          Red Flag Warnings:
                        </strong>
                        <ul className="list-disc list-inside space-y-0.5 text-[11px]">
                          {m.triageResult.redFlagAlerts.map((flag, i) => (
                            <li key={i}>{flag}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Safe Self-Care Steps */}
                    <div>
                      <strong className="text-[11px] text-slate-700 block mb-1">Recommended Self-Care Steps:</strong>
                      <ul className="list-disc list-inside text-slate-600 space-y-0.5 text-[11px]">
                        {m.triageResult.safeSelfCareSteps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Doctor Specialty & Timeframe */}
                    <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span>Seek care: <strong>{m.triageResult.timeframeToSeekCare}</strong></span>
                      <Link
                        href="/patient/appointments"
                        className="text-sky-600 font-bold hover:underline flex items-center gap-1"
                      >
                        <span>Consult {m.triageResult.recommendedDoctorSpecialty || 'Physician'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                )}

                <span className={`text-[10px] block ${m.sender === 'user' ? 'text-sky-100 text-right' : 'text-slate-400'}`}>
                  {m.time}
                </span>
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isThinking && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3.5 rounded-2xl rounded-tl-xs bg-slate-50 border border-slate-200 text-xs text-slate-500 flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-sky-600" />
                <span>Evaluating symptoms & clinical knowledge base...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center gap-2 overflow-x-auto text-[11px]">
          <span className="text-slate-400 shrink-0 font-medium pl-1">Try:</span>
          <button
            onClick={() => handleSendMessage('मुझे तीन दिन से हल्का बुखार और सिरदर्द है।')}
            className="px-2.5 py-1 rounded-full bg-white hover:bg-sky-50 border border-slate-200 text-slate-700 shrink-0 transition-colors"
          >
            "मुझे तीन दिन से बुखार है" (Hindi)
          </button>
          <button
            onClick={() => handleSendMessage('Can I take Ibuprofen with my daily Telmisartan blood pressure medicine?')}
            className="px-2.5 py-1 rounded-full bg-white hover:bg-sky-50 border border-slate-200 text-slate-700 shrink-0 transition-colors"
          >
            "Can I take Ibuprofen with Telmisartan?"
          </button>
          <button
            onClick={() => handleSendMessage('I have sudden severe chest tightness and shortness of breath.')}
            className="px-2.5 py-1 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 text-red-800 shrink-0 font-semibold transition-colors"
          >
            "Severe chest pain" (Test Red-Flag Emergency)
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type your health question or symptoms in English, Hindi, or Nepali..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:outline-none focus:border-sky-500 focus:bg-white"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isThinking}
            className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
