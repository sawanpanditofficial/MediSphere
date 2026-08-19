'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Activity, 
  User, 
  Stethoscope, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Lock,
  Hospital,
  Phone,
  Mail,
  Calendar,
  Heart
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function SignupPage() {
  const router = useRouter();
  const { setRole, createBlankPatient, showToast, verifyDoctor } = useApp();
  const [selectedRole, setSelectedRole] = useState<'patient' | 'doctor'>('patient');

  // Patient Form State
  const [patientForm, setPatientForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    dob: '',
    gender: 'Male' as const,
    bloodGroup: 'O+' as const,
    preferredLanguage: 'en' as const,
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyRelation: 'Parent',
    knownAllergies: '',
    chronicConditions: '',
    password: '',
    confirmPassword: ''
  });

  // Doctor Form State
  const [doctorForm, setDoctorForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    specialty: 'Internal Medicine',
    licenseNumber: '',
    hospital: '',
    experienceYears: '5',
    languages: 'English, Hindi',
    location: 'New Delhi, India',
    password: '',
    confirmPassword: ''
  });

  const handlePatientSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (patientForm.password !== patientForm.confirmPassword) {
      showToast('Password Mismatch', 'Passwords entered do not match. Please re-enter.', 'danger');
      return;
    }

    createBlankPatient({
      fullName: patientForm.fullName || 'New Patient',
      email: patientForm.email,
      phone: patientForm.phone,
      dob: patientForm.dob,
      gender: patientForm.gender,
      bloodGroup: patientForm.bloodGroup,
      emergencyContactName: patientForm.emergencyContactName,
      emergencyContactPhone: patientForm.emergencyContactPhone,
      emergencyRelation: patientForm.emergencyRelation,
      knownAllergies: patientForm.knownAllergies,
      chronicConditions: patientForm.chronicConditions
    });

    router.push('/patient/dashboard');
  };

  const handleDoctorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (doctorForm.password !== doctorForm.confirmPassword) {
      showToast('Password Mismatch', 'Passwords entered do not match. Please re-enter.', 'danger');
      return;
    }

    setRole('doctor');
    showToast('Registration Submitted', 'Doctor profile created with status: Pending Verification. Administrator review initiated.', 'info');
    router.push('/doctor/dashboard');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="max-w-xl w-full medical-card p-8 space-y-6 shadow-sm border border-slate-200 bg-white">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Create Your MediSphere Account</h1>
          <p className="text-xs text-slate-500">
            Select your account type to generate a clean Digital Health Passport or Clinical Station
          </p>
        </div>

        {/* Role Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
          <button
            type="button"
            onClick={() => setSelectedRole('patient')}
            className={`py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              selectedRole === 'patient'
                ? 'bg-white text-sky-700 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>I am a Patient</span>
          </button>
          <button
            type="button"
            onClick={() => setSelectedRole('doctor')}
            className={`py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              selectedRole === 'doctor'
                ? 'bg-white text-sky-700 shadow-xs border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>I am a Doctor</span>
          </button>
        </div>

        {/* Patient Registration Form */}
        {selectedRole === 'patient' && (
          <form onSubmit={handlePatientSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Full Legal Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={patientForm.fullName}
                  onChange={(e) => setPatientForm({ ...patientForm, fullName: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="sarah@example.com"
                  value={patientForm.email}
                  onChange={(e) => setPatientForm({ ...patientForm, email: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 019-2834"
                  value={patientForm.phone}
                  onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Date of Birth *</label>
                <input
                  type="date"
                  required
                  value={patientForm.dob}
                  onChange={(e) => setPatientForm({ ...patientForm, dob: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Blood Group *</label>
                <select
                  value={patientForm.bloodGroup}
                  onChange={(e) => setPatientForm({ ...patientForm, bloodGroup: e.target.value as any })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-bold focus:outline-none focus:border-sky-500 focus:bg-white"
                >
                  <option value="O+">O+ (Positive)</option>
                  <option value="O-">O- (Negative)</option>
                  <option value="A+">A+ (Positive)</option>
                  <option value="A-">A- (Negative)</option>
                  <option value="B+">B+ (Positive)</option>
                  <option value="B-">B- (Negative)</option>
                  <option value="AB+">AB+ (Positive)</option>
                  <option value="AB-">AB- (Negative)</option>
                </select>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <span className="font-bold text-slate-800 block">Emergency Contact (First Responder Access)</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Contact Name"
                  value={patientForm.emergencyContactName}
                  onChange={(e) => setPatientForm({ ...patientForm, emergencyContactName: e.target.value })}
                  className="p-2 rounded-lg bg-white border border-slate-300 text-slate-900"
                />
                <input
                  type="tel"
                  placeholder="Emergency Phone"
                  value={patientForm.emergencyContactPhone}
                  onChange={(e) => setPatientForm({ ...patientForm, emergencyContactPhone: e.target.value })}
                  className="p-2 rounded-lg bg-white border border-slate-300 text-slate-900"
                />
                <input
                  type="text"
                  placeholder="Relation (e.g. Spouse, Parent)"
                  value={patientForm.emergencyRelation}
                  onChange={(e) => setPatientForm({ ...patientForm, emergencyRelation: e.target.value })}
                  className="p-2 rounded-lg bg-white border border-slate-300 text-slate-900"
                />
              </div>
            </div>

            {/* Allergies & Conditions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Known Allergies (if any)</label>
                <input
                  type="text"
                  placeholder="e.g. Penicillin, Peanuts, Sulfa"
                  value={patientForm.knownAllergies}
                  onChange={(e) => setPatientForm({ ...patientForm, knownAllergies: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Chronic Conditions (if any)</label>
                <input
                  type="text"
                  placeholder="e.g. Hypertension, Asthma"
                  value={patientForm.chronicConditions}
                  onChange={(e) => setPatientForm({ ...patientForm, chronicConditions: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Create Password *</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={patientForm.password}
                  onChange={(e) => setPatientForm({ ...patientForm, password: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Confirm Password *</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={patientForm.confirmPassword}
                  onChange={(e) => setPatientForm({ ...patientForm, confirmPassword: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Initialize My Digital Health Passport</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Doctor Registration Form */}
        {selectedRole === 'doctor' && (
          <form onSubmit={handleDoctorSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Full Name with Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Amit Patel"
                  value={doctorForm.fullName}
                  onChange={(e) => setDoctorForm({ ...doctorForm, fullName: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Medical Specialty *</label>
                <select
                  value={doctorForm.specialty}
                  onChange={(e) => setDoctorForm({ ...doctorForm, specialty: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-medium focus:outline-none focus:border-sky-500 focus:bg-white"
                >
                  <option value="Cardiology & Internal Medicine">Cardiology & Internal Medicine</option>
                  <option value="Pediatrics & Adolescent Care">Pediatrics & Adolescent Care</option>
                  <option value="Orthopedics & Joint Replacement">Orthopedics & Joint Replacement</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Pulmonology">Pulmonology</option>
                  <option value="General & Family Medicine">General & Family Medicine</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Medical Registration / License No *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. MD-55219-DEL"
                  value={doctorForm.licenseNumber}
                  onChange={(e) => setDoctorForm({ ...doctorForm, licenseNumber: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-mono focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Primary Hospital / Clinic *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apollo Hospitals, New Delhi"
                  value={doctorForm.hospital}
                  onChange={(e) => setDoctorForm({ ...doctorForm, hospital: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="doctor@hospital.com"
                  value={doctorForm.email}
                  onChange={(e) => setDoctorForm({ ...doctorForm, email: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 11 2651 5050"
                  value={doctorForm.phone}
                  onChange={(e) => setDoctorForm({ ...doctorForm, phone: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Experience (Years) *</label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={doctorForm.experienceYears}
                  onChange={(e) => setDoctorForm({ ...doctorForm, experienceYears: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
            </div>

            {/* Passwords */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Create Password *</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={doctorForm.password}
                  onChange={(e) => setDoctorForm({ ...doctorForm, password: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Confirm Password *</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={doctorForm.confirmPassword}
                  onChange={(e) => setDoctorForm({ ...doctorForm, confirmPassword: e.target.value })}
                  className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>Doctor accounts require license verification by hospital administration before digital prescribing is unlocked.</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Register Doctor Profile</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="pt-2 border-t border-slate-200 text-center text-xs text-slate-500">
          <span>Already have an account? </span>
          <Link href="/login" className="text-sky-600 font-bold hover:underline">
            Sign In Here →
          </Link>
        </div>
      </div>
    </div>
  );
}
