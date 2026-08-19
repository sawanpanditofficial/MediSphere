'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Clock, 
  Filter, 
  Activity, 
  Pill, 
  FlaskConical, 
  AlertTriangle, 
  Stethoscope, 
  Calendar, 
  ShieldCheck, 
  ChevronRight, 
  FileText, 
  Hospital,
  X,
  Plus
} from 'lucide-react';

export default function TimelinePage() {
  const { patient, addTimelineEvent } = useApp();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeModalEvent, setActiveModalEvent] = useState<any | null>(null);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);

  // New Event Form State
  const [eventForm, setEventForm] = useState<{
    title: string;
    date: string;
    type: 'consultation' | 'diagnosis' | 'medication_start' | 'medication_change' | 'lab_report' | 'hospitalization' | 'vaccination' | 'surgery';
    description: string;
    doctor: string;
    hospital: string;
  }>({
    title: '',
    date: new Date().toISOString().split('T')[0],
    type: 'consultation',
    description: '',
    doctor: 'Dr. Ananya Sharma',
    hospital: 'Max Super Speciality Hospital'
  });

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title.trim()) return;

    addTimelineEvent({
      id: `tl-${Date.now()}`,
      date: eventForm.date,
      type: eventForm.type,
      title: eventForm.title,
      description: eventForm.description || 'Clinical health event documented.',
      doctor: eventForm.doctor,
      hospital: eventForm.hospital,
      highlight: eventForm.type === 'hospitalization' || eventForm.type === 'diagnosis'
    });

    setIsAddEventModalOpen(false);
    setEventForm({
      title: '',
      date: new Date().toISOString().split('T')[0],
      type: 'consultation',
      description: '',
      doctor: 'Dr. Ananya Sharma',
      hospital: 'Max Super Speciality Hospital'
    });
  };

  const filteredTimeline = patient.timeline.filter(e => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'consultations') return e.type === 'consultation';
    if (selectedFilter === 'medications') return e.type === 'medication_start' || e.type === 'medication_change';
    if (selectedFilter === 'labs') return e.type === 'lab_report';
    if (selectedFilter === 'hospitalization') return e.type === 'hospitalization';
    return true;
  });

  const getEventBadge = (type: string) => {
    switch (type) {
      case 'hospitalization':
        return { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50 border-red-200', label: 'Emergency / Adverse Event' };
      case 'diagnosis':
        return { icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', label: 'Clinical Diagnosis' };
      case 'medication_start':
      case 'medication_change':
        return { icon: Pill, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200', label: 'Medication Update' };
      case 'lab_report':
        return { icon: FlaskConical, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200', label: 'Laboratory Diagnostic' };
      case 'consultation':
        return { icon: Stethoscope, color: 'text-sky-600', bg: 'bg-sky-50 border-sky-200', label: 'Doctor Encounter' };
      default:
        return { icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50 border-purple-200', label: 'Health Event' };
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Clock className="w-7 h-7 text-sky-600" />
            <span>Longitudinal Health Timeline</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Chronological multi-year health narrative aggregated from hospitals, labs, and clinics.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            onClick={() => setIsAddEventModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Record Health Event</span>
          </button>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-1 overflow-x-auto p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs">
        {['all', 'consultations', 'medications', 'labs', 'hospitalization'].map((f) => (
          <button
            key={f}
            onClick={() => setSelectedFilter(f)}
            className={`px-3 py-1.5 rounded-lg font-medium capitalize transition-all whitespace-nowrap ${
              selectedFilter === f
                ? 'bg-sky-600 text-white font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Timeline Graphic Track */}
      {filteredTimeline.length > 0 ? (
        <div className="relative border-l-2 border-slate-200 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-6">
          {filteredTimeline.map((item) => {
            const badge = getEventBadge(item.type);
            const Icon = badge.icon;

            return (
              <div key={item.id} className="relative group">
                {/* Point on timeline line */}
                <div className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full ${badge.bg} border flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform bg-white`}>
                  <Icon className={`w-3.5 h-3.5 ${badge.color}`} />
                </div>

                {/* Event Card */}
                <div 
                  onClick={() => setActiveModalEvent(item)}
                  className={`medical-card p-5 border cursor-pointer hover:shadow-md transition-all space-y-2 bg-white ${
                    item.highlight ? 'border-l-4 border-l-red-500 border-slate-200' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${badge.bg} ${badge.color}`}>
                        {badge.label}
                      </span>
                      <span className="text-xs font-mono text-slate-500">{item.date}</span>
                    </div>
                    <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                      <Hospital className="w-3.5 h-3.5 text-slate-400" />
                      {item.hospital}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 group-hover:text-sky-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Recorded by: <strong>{item.doctor}</strong></span>
                    <span className="text-sky-600 font-bold flex items-center gap-0.5">
                      View details <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="medical-card p-12 text-center bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm">
          <Clock className="w-10 h-10 text-slate-400 mx-auto" />
          <h4 className="font-bold text-slate-800 text-sm">No health events matching filter</h4>
          <p className="text-xs text-slate-500">Click "Record Health Event" above to log a clinical consultation, lab, or diagnosis.</p>
        </div>
      )}

      {/* Add Event Modal */}
      {isAddEventModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-md rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-sky-600" />
                <span>Record Past Health Event</span>
              </h3>
              <button onClick={() => setIsAddEventModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Annual Health Checkup / Diagnosis"
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-semibold focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={eventForm.date}
                    onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category *</label>
                  <select
                    value={eventForm.type}
                    onChange={(e) => setEventForm({ ...eventForm, type: e.target.value as any })}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white font-medium"
                  >
                    <option value="consultation">Doctor Consultation</option>
                    <option value="diagnosis">Clinical Diagnosis</option>
                    <option value="medication_start">Medication Started</option>
                    <option value="lab_report">Lab Diagnostic</option>
                    <option value="vaccination">Vaccination</option>
                    <option value="hospitalization">Hospitalization / Surgery</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Doctor / Practitioner Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Ananya Sharma"
                  value={eventForm.doctor}
                  onChange={(e) => setEventForm({ ...eventForm, doctor: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Hospital / Clinic Facility</label>
                <input
                  type="text"
                  placeholder="e.g. Max Super Speciality Hospital"
                  value={eventForm.hospital}
                  onChange={(e) => setEventForm({ ...eventForm, hospital: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Clinical Notes & Summary</label>
                <textarea
                  rows={3}
                  placeholder="Enter diagnosis findings, prescribed actions, or observations..."
                  value={eventForm.description}
                  onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddEventModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-xs"
                >
                  Save to Timeline
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details View Modal */}
      {activeModalEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-700">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="font-bold text-base text-slate-900">{activeModalEvent.title}</span>
              <button onClick={() => setActiveModalEvent(null)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-slate-500 font-mono">Date: {activeModalEvent.date} • Facility: {activeModalEvent.hospital}</p>
              <p className="text-slate-800 leading-relaxed text-sm bg-slate-50 p-3 rounded-xl border border-slate-200">
                {activeModalEvent.description}
              </p>
              <p className="text-slate-500">Attending Physician: <strong>{activeModalEvent.doctor}</strong></p>
            </div>

            <button
              onClick={() => setActiveModalEvent(null)}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
