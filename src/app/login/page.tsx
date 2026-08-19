'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Activity, User, Stethoscope, ShieldCheck, ArrowRight, Lock } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function LoginPage() {
  const router = useRouter();
  const { setRole, setDoctorContextMode, showToast } = useApp();
  const [selectedRole, setSelectedRole] = useState<'patient' | 'doctor' | 'admin'>('patient');

  const [identifier, setIdentifier] = useState('HP-2026-984210');
  const [password, setPassword] = useState('password123');

  const handleRoleChange = (role: 'patient' | 'doctor' | 'admin') => {
    setSelectedRole(role);
    if (role === 'patient') {
      setIdentifier('HP-2026-984210');
    } else if (role === 'doctor') {
      setIdentifier('MD-98214-DEL (Dr. Ananya Sharma)');
    } else {
      setIdentifier('admin@medisphere.hospital.org');
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedRole === 'patient') {
      setRole('patient');
      showToast('Welcome Back', 'Logged in as Sawan Pandit (Patient Portal)', 'success');
      router.push('/patient/dashboard');
    } else if (selectedRole === 'doctor') {
      setRole('doctor');
      setDoctorContextMode('doctor');
      showToast('Clinical Station Active', 'Logged in as Dr. Ananya Sharma (Cardiology)', 'success');
      router.push('/doctor/dashboard');
    } else {
      setRole('admin');
      showToast('Admin Session Started', 'Chief Medical Officer / System Administrator console opened.', 'success');
      router.push('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-slate-50">
      <div className="max-w-md w-full medical-card p-8 space-y-6 shadow-sm border border-slate-200 bg-white">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Sign In to MediSphere</h1>
          <p className="text-xs text-slate-500">Select your role to access your healthcare portal</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
          <button
            type="button"
            onClick={() => handleRoleChange('patient')}
            className={`py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${
              selectedRole === 'patient'
                ? 'bg-white text-sky-700 shadow-xs font-bold border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Patient</span>
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('doctor')}
            className={`py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${
              selectedRole === 'doctor'
                ? 'bg-white text-sky-700 shadow-xs font-bold border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>Doctor</span>
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('admin')}
            className={`py-2 rounded-lg transition-all flex flex-col items-center gap-1 ${
              selectedRole === 'admin'
                ? 'bg-white text-sky-700 shadow-xs font-bold border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Admin</span>
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 font-semibold mb-1">
              {selectedRole === 'patient'
                ? 'Health ID or Mobile Number'
                : selectedRole === 'doctor'
                ? 'Medical Registration License No / Email'
                : 'Administrative Email / SSO ID'}
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 font-medium focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2.5 rounded-lg bg-slate-50 border border-slate-300 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm shadow-xs transition-all flex items-center justify-center gap-2"
          >
            <span>
              {selectedRole === 'patient'
                ? 'Open Patient Passport'
                : selectedRole === 'doctor'
                ? 'Enter Doctor Clinical Station'
                : 'Enter Admin Control Center'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-3 border-t border-slate-200 text-center text-xs text-slate-500">
          <span>New to MediSphere? </span>
          <Link href="/signup" className="text-sky-600 font-bold hover:underline">
            Create Health Passport →
          </Link>
        </div>
      </div>
    </div>
  );
}
