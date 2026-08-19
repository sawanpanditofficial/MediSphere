'use client';

import React, { useState } from 'react';
import { DOCTOR_ANANYA, OTHER_DOCTORS } from '@/lib/mock-data';
import { useApp } from '@/context/AppContext';
import { 
  Stethoscope, 
  Search, 
  Star, 
  MapPin, 
  Languages, 
  Calendar, 
  CheckCircle2, 
  ShieldCheck, 
  Video, 
  Building 
} from 'lucide-react';
import Link from 'next/link';

export default function DoctorDiscoveryPage() {
  const { bookAppointment, showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const allDoctors = [DOCTOR_ANANYA, ...OTHER_DOCTORS];

  const filteredDoctors = allDoctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.hospital.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
    return matchesSearch && matchesSpecialty;
  });

  const handleQuickBook = (doc: any) => {
    bookAppointment({
      doctorId: doc.id,
      doctorName: doc.name,
      doctorSpecialty: doc.specialty,
      hospital: doc.hospital,
      dateTime: 'Tomorrow at 10:30 AM',
      mode: 'in_person',
      chiefComplaint: 'Routine Clinical Evaluation'
    });
  };

  return (
    <div className="space-y-6 pb-12 max-w-6xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
          <Stethoscope className="w-7 h-7 text-sky-600" />
          <span>Verified Doctors & Specialists</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Search accredited medical consultants, check clinic availability, and connect securely with your Health Passport.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by doctor name, specialty, or hospital..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-medium text-xs focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          {['All', 'Cardiology', 'Orthopedics', 'Neurology', 'Pulmonology'].map((spec) => (
            <button
              key={spec}
              onClick={() => setSelectedSpecialty(spec)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                selectedSpecialty === spec
                  ? 'bg-sky-600 text-white font-bold shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDoctors.map((doc) => (
          <div key={doc.id} className="medical-card p-5 bg-white border border-slate-200 space-y-4 shadow-sm flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-base border border-sky-200">
                    {doc.name.split(' ')[1]?.[0] || 'D'}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-base text-slate-900">{doc.name}</h3>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <p className="text-xs text-sky-700 font-medium">{doc.specialty}</p>
                    <span className="text-[11px] text-slate-500 font-mono">Reg: {doc.licenseNumber}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-xs font-bold text-amber-800">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{doc.rating}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                <p className="text-slate-700 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-slate-400" />
                  <span>{doc.hospital}</span>
                </p>
                <p className="text-slate-500">
                  {doc.experienceYears} Years Experience • Languages: {doc.languages.join(', ')}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <div className="text-xs">
                <span className="text-slate-400 text-[10px] block">Consultation Fee</span>
                <strong className="text-slate-900 font-black">{doc.consultationFee}</strong>
              </div>

              <button
                onClick={() => handleQuickBook(doc)}
                className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Slot</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
