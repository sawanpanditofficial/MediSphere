'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  TrendingUp, 
  Activity, 
  Heart, 
  Droplet, 
  Weight, 
  Sparkles,
  ArrowDownRight,
  Plus,
  X,
  Calendar
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

export default function HealthTrendsPage() {
  const { patient, addHealthMetric } = useApp();
  const [activeMetric, setActiveMetric] = useState<'bp' | 'glucose' | 'heartRate' | 'weight'>('bp');
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  // Vitals Form State
  const [vitalsForm, setVitalsForm] = useState({
    date: new Date().toISOString().split('T')[0],
    systolicBp: '120',
    diastolicBp: '80',
    heartRate: '72',
    fastingGlucose: '100',
    weight: '68'
  });

  const handleLogVitals = (e: React.FormEvent) => {
    e.preventDefault();
    addHealthMetric({
      date: vitalsForm.date,
      systolicBp: parseInt(vitalsForm.systolicBp) || 120,
      diastolicBp: parseInt(vitalsForm.diastolicBp) || 80,
      heartRate: parseInt(vitalsForm.heartRate) || 72,
      fastingGlucose: parseInt(vitalsForm.fastingGlucose) || 100,
      weight: parseFloat(vitalsForm.weight) || 68,
      spO2: 99
    });
    setIsLogModalOpen(false);
  };

  const latestMetric = patient.healthMetrics[patient.healthMetrics.length - 1] || {
    systolicBp: 120,
    diastolicBp: 80,
    heartRate: 72,
    fastingGlucose: 100,
    weight: patient.weightKg || 68
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <TrendingUp className="w-7 h-7 text-sky-600" />
            <span>Longitudinal Vital Trends & Analytics</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Telemetry trends over time for Blood Pressure, Fasting Glucose, Heart Rate, and Weight.
          </p>
        </div>

        <button
          onClick={() => setIsLogModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          <span>Log New Vitals</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          onClick={() => setActiveMetric('bp')}
          className={`p-4 rounded-xl border text-left transition-all ${
            activeMetric === 'bp'
              ? 'bg-sky-50 border-sky-500 shadow-xs'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Blood Pressure</span>
            <Activity className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">
            {latestMetric.systolicBp || 120}/{latestMetric.diastolicBp || 80} <span className="text-xs font-normal text-slate-500">mmHg</span>
          </div>
          <span className="text-[10px] text-emerald-600 flex items-center gap-0.5 mt-1 font-semibold">
            <ArrowDownRight className="w-3.5 h-3.5" /> Target range
          </span>
        </button>

        <button
          onClick={() => setActiveMetric('glucose')}
          className={`p-4 rounded-xl border text-left transition-all ${
            activeMetric === 'glucose'
              ? 'bg-sky-50 border-sky-500 shadow-xs'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Fasting Glucose</span>
            <Droplet className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">
            {latestMetric.fastingGlucose || 100} <span className="text-xs font-normal text-slate-500">mg/dL</span>
          </div>
          <span className="text-[10px] text-emerald-600 flex items-center gap-0.5 mt-1 font-semibold">
            Normal Glycemic Index
          </span>
        </button>

        <button
          onClick={() => setActiveMetric('heartRate')}
          className={`p-4 rounded-xl border text-left transition-all ${
            activeMetric === 'heartRate'
              ? 'bg-sky-50 border-sky-500 shadow-xs'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Resting Pulse</span>
            <Heart className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">
            {latestMetric.heartRate || 72} <span className="text-xs font-normal text-slate-500">bpm</span>
          </div>
          <span className="text-[10px] text-slate-500 block mt-1">Normal Sinus Rhythm</span>
        </button>

        <button
          onClick={() => setActiveMetric('weight')}
          className={`p-4 rounded-xl border text-left transition-all ${
            activeMetric === 'weight'
              ? 'bg-sky-50 border-sky-500 shadow-xs'
              : 'bg-white border-slate-200 hover:border-slate-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Weight</span>
            <Weight className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 mt-2">
            {latestMetric.weight || patient.weightKg || 68.0} <span className="text-xs font-normal text-slate-500">kg</span>
          </div>
          <span className="text-[10px] text-slate-500 block mt-1">BMI {patient.bmi || 22.0}</span>
        </button>
      </div>

      {/* Chart Canvas */}
      <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
        <h3 className="font-bold text-base text-slate-900">
          {activeMetric === 'bp' && 'Blood Pressure Trend (Systolic / Diastolic mmHg)'}
          {activeMetric === 'glucose' && 'Fasting Blood Sugar Trend (mg/dL)'}
          {activeMetric === 'heartRate' && 'Resting Heart Rate (bpm)'}
          {activeMetric === 'weight' && 'Body Mass Index & Weight (kg)'}
        </h3>

        {patient.healthMetrics.length > 0 ? (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={patient.healthMetrics}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={['auto', 'auto']} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '12px', fontSize: '12px', color: '#0f172a' }} />
                {activeMetric === 'bp' && (
                  <>
                    <Line type="monotone" dataKey="systolicBp" name="Systolic (mmHg)" stroke="#0284c7" strokeWidth={2.5} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="diastolicBp" name="Diastolic (mmHg)" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} />
                  </>
                )}
                {activeMetric === 'glucose' && (
                  <Line type="monotone" dataKey="fastingGlucose" name="Fasting Glucose (mg/dL)" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 4 }} />
                )}
                {activeMetric === 'heartRate' && (
                  <Line type="monotone" dataKey="heartRate" name="Heart Rate (bpm)" stroke="#e11d48" strokeWidth={2.5} dot={{ r: 4 }} />
                )}
                {activeMetric === 'weight' && (
                  <Line type="monotone" dataKey="weight" name="Weight (kg)" stroke="#0d9488" strokeWidth={2.5} dot={{ r: 4 }} />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="p-12 text-center text-slate-500 text-xs">
            No vitals logged yet. Click "Log New Vitals" above to record your baseline reading.
          </div>
        )}
      </div>

      {/* Log Vitals Modal */}
      {isLogModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Activity className="w-5 h-5 text-sky-600" />
                <span>Log Clinical Vitals</span>
              </h3>
              <button onClick={() => setIsLogModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleLogVitals} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Reading Date *</label>
                <input
                  type="date"
                  required
                  value={vitalsForm.date}
                  onChange={(e) => setVitalsForm({ ...vitalsForm, date: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Systolic BP (mmHg)</label>
                  <input
                    type="number"
                    placeholder="120"
                    value={vitalsForm.systolicBp}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, systolicBp: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Diastolic BP (mmHg)</label>
                  <input
                    type="number"
                    placeholder="80"
                    value={vitalsForm.diastolicBp}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, diastolicBp: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Pulse (bpm)</label>
                  <input
                    type="number"
                    placeholder="72"
                    value={vitalsForm.heartRate}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, heartRate: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Fasting (mg/dL)</label>
                  <input
                    type="number"
                    placeholder="100"
                    value={vitalsForm.fastingGlucose}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, fastingGlucose: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="68.0"
                    value={vitalsForm.weight}
                    onChange={(e) => setVitalsForm({ ...vitalsForm, weight: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsLogModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-xs"
                >
                  Save Readings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
