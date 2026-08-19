'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { DOCTOR_ANANYA, OTHER_DOCTORS } from '@/lib/mock-data';
import { 
  Calendar, 
  Clock, 
  Stethoscope, 
  Plus, 
  CheckCircle2, 
  Video, 
  MapPin, 
  AlertCircle, 
  Sparkles, 
  ArrowRight, 
  X 
} from 'lucide-react';
import Link from 'next/link';

export default function AppointmentsPage() {
  const { appointments, bookAppointment, showToast } = useApp();
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(DOCTOR_ANANYA.id);
  const [selectedMode, setSelectedMode] = useState<'in_person' | 'video'>('in_person');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('Tomorrow, 11:30 AM');
  const [complaintInput, setComplaintInput] = useState('Cardiometabolic checkup & prescription review');

  const allDoctors = [DOCTOR_ANANYA, ...OTHER_DOCTORS];

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const doc = allDoctors.find(d => d.id === selectedDoctor) || DOCTOR_ANANYA;

    bookAppointment({
      doctorId: doc.id,
      doctorName: doc.name,
      doctorSpecialty: doc.specialty,
      hospital: doc.hospital,
      dateTime: selectedTimeSlot,
      mode: selectedMode,
      chiefComplaint: complaintInput,
    });

    setIsBookingModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
            <Calendar className="w-7 h-7 text-sky-600" />
            <span>Consultations & Appointments</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Book in-person hospital visits or teleconsultation sessions with verified specialists.
          </p>
        </div>

        <button
          onClick={() => setIsBookingModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-2 self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          <span>Book New Appointment</span>
        </button>
      </div>

      {/* Upcoming Bookings List */}
      <div className="medical-card p-6 bg-white border border-slate-200 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-bold text-base text-slate-900">Scheduled Appointments ({appointments.length})</h3>
        </div>

        {appointments.length > 0 ? (
          <div className="space-y-3">
            {appointments.map((apt) => (
              <div key={apt.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded uppercase">
                      Token: {apt.tokenNumber}
                    </span>
                    <span className="text-slate-500 capitalize">{apt.mode.replace('_', ' ')} Consultation</span>
                  </div>
                  <h4 className="font-bold text-base text-slate-900">{apt.doctorName}</h4>
                  <p className="text-slate-600">{apt.doctorSpecialty} • {apt.hospital}</p>
                  <p className="text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200 inline-block">
                    <strong>Reason:</strong> {apt.chiefComplaint}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
                  <div className="text-left sm:text-right">
                    <span className="text-sm font-bold text-slate-900 block">{apt.dateTime}</span>
                    <span className="text-xs text-emerald-700 font-semibold">Status: Confirmed</span>
                  </div>
                  <button
                    onClick={() => showToast('Reminder Set', 'We will notify you 2 hours prior to consultation.', 'info')}
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors"
                  >
                    Set Alert
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
            <Calendar className="w-10 h-10 text-slate-400 mx-auto" />
            <div>
              <h4 className="font-bold text-slate-800 text-sm">No scheduled consultations</h4>
              <p className="text-xs text-slate-500 mt-1">Book an in-person clinic visit or teleconsultation with our verified medical staff.</p>
            </div>
            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Book First Consultation</span>
            </button>
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-4 text-xs text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-base text-slate-900">Book Doctor Consultation</h3>
              <button onClick={() => setIsBookingModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateBooking} className="space-y-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Physician *</label>
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-medium focus:bg-white"
                >
                  {allDoctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} — {doc.specialty} ({doc.hospital})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Consultation Mode *</label>
                  <select
                    value={selectedMode}
                    onChange={(e) => setSelectedMode(e.target.value as any)}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  >
                    <option value="in_person">In-Person Clinic Visit</option>
                    <option value="video">Telehealth Video Call</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Slot *</label>
                  <select
                    value={selectedTimeSlot}
                    onChange={(e) => setSelectedTimeSlot(e.target.value)}
                    className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                  >
                    <option value="Tomorrow, 10:00 AM">Tomorrow, 10:00 AM</option>
                    <option value="Tomorrow, 11:30 AM">Tomorrow, 11:30 AM</option>
                    <option value="Friday, 02:00 PM">Friday, 02:00 PM</option>
                    <option value="Saturday, 09:30 AM">Saturday, 09:30 AM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Chief Reason for Consultation *</label>
                <input
                  type="text"
                  required
                  value={complaintInput}
                  onChange={(e) => setComplaintInput(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:bg-white"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsBookingModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-xs"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
