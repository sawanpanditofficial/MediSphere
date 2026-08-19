'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { 
  Stethoscope, 
  LayoutDashboard, 
  Users, 
  QrCode, 
  FileText, 
  Pill, 
  Sparkles, 
  Share2, 
  Calendar, 
  History, 
  User, 
  Search, 
  ShieldCheck,
  Building,
  Heart,
  Lock,
  ArrowRight
} from 'lucide-react';

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole, doctor, patient, doctorContextMode, setDoctorContextMode } = useApp();
  const [searchHealthId, setSearchHealthId] = useState('');

  // 1. Role Access Guard: Only Doctor or Admin can access Doctor Station
  if (role === 'patient') {
    return (
      <div className="min-h-[75vh] flex items-center justify-center p-4 bg-slate-50">
        <div className="max-w-md w-full medical-card p-8 bg-white border border-slate-200 text-center space-y-4 shadow-sm">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-slate-900">Doctor Access Required</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            You are currently signed in as a <strong>Patient ({patient.name})</strong>. The Clinical Station and Digital Prescribing engine require verified physician credentials.
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/patient/dashboard"
              className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-1.5"
            >
              <span>Return to My Patient Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => {
                setRole('doctor');
                router.push('/doctor/dashboard');
              }}
              className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200"
            >
              Switch to Doctor Account
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Clinical Dashboard', href: '/doctor/dashboard', icon: LayoutDashboard },
    { label: 'Patient Charts', href: `/doctor/patients/${patient.id}`, icon: Users },
    { label: 'Scan Patient QR', href: '/doctor/scan', icon: QrCode },
    { label: 'Prescription & Drug Safety', href: '/doctor/prescription', icon: Pill },
    { label: 'AI Doctor Scribe', href: '/doctor/consultation', icon: FileText },
    { label: 'Clinical AI Copilot', href: '/doctor/clinical-copilot', icon: Sparkles },
    { label: 'Specialist Referrals', href: '/doctor/referrals', icon: Share2 },
    { label: 'Appointments Queue', href: '/doctor/appointments', icon: Calendar },
    { label: 'Access Audit History', href: '/doctor/access-log', icon: History },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchHealthId.trim()) {
      router.push(`/doctor/patients/${patient.id}`);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Clinical Station Bar */}
      <div className="bg-white border-b border-slate-200 py-2.5 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        {/* Doctor Identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center font-bold text-white shadow-xs">
            {doctor.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-sm text-slate-900">{doctor.name}</h3>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                {doctor.verificationStatus === 'pending' ? 'PENDING VERIFICATION' : 'VERIFIED MD'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">{doctor.specialty} • {doctor.hospital}</p>
          </div>
        </div>

        {/* Search & Quick QR Scan */}
        <div className="flex items-center gap-2">
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchHealthId}
              onChange={(e) => setSearchHealthId(e.target.value)}
              placeholder="Search Health ID (e.g. HP-2026-984210)..."
              className="pl-8 pr-4 py-1.5 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white w-60 shadow-xs"
            />
          </form>

          <Link
            href="/doctor/scan"
            className="px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <QrCode className="w-4 h-4" />
            <span>Scan QR</span>
          </Link>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 p-4 shrink-0 hidden md:block shadow-xs">
          <nav className="space-y-1 text-xs">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href.includes('/doctor/patients') && pathname.includes('/doctor/patients'));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-medium transition-all ${
                    isActive
                      ? 'bg-sky-600 text-white font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-6xl">
          {children}
        </main>
      </div>
    </div>
  );
}
